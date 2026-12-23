// The speed of a body in its orbit, by the perpendicular from the focus to the tangent.
// No dependency: the figure's folder is all it needs. Made from its source by the edition's figure kit.
(() => {
  'use strict';

  // ---- Drawing: each function returns a piece of SVG, as text. The live figure and its still plates use the same ones. ----

  const SANS = "Seravek, 'Gill Sans Nova', Ubuntu, Calibri, 'DejaVu Sans', sans-serif";
  const SERIF = "Charter, 'Bitstream Charter', 'Sitka Text', Cambria, 'Iowan Old Style', Georgia, serif";
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const at = (v) => String(Math.round(v * 100) / 100);
  const attrs = (o) => Object.entries(o).filter(([, v]) => v !== undefined && v !== false).map(([k, v]) => ` ${k}="${esc(typeof v === 'number' ? at(v) : v)}"`).join('');
  const tag = (name, o, inside) => `<${name}${attrs(o)}${inside === undefined ? ' /' : ''}>${inside === undefined ? '' : `${inside}</${name}>`}`;
  const line = (x1, y1, x2, y2, o = {}) => tag('line', { x1, y1, x2, y2, stroke: 'currentColor', 'stroke-width': 1.2, ...o });
  const circle = (cx, cy, r, o = {}) => tag('circle', { cx, cy, r, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.2, ...o });
  const path = (d, o = {}) => tag('path', { d, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.2, ...o });
  const poly = (points, o = {}) => path(`M ${points.map(([x, y]) => `${at(x)} ${at(y)}`).join(' L ')} Z`, o);
  /** `s` is marked-up text already: plain words go through `esc` first. */
  const text = (x, y, s, o = {}) => tag('text', { x, y, 'font-family': SANS, 'font-size': 14, fill: 'currentColor', ...o }, s);
  const QUIET = '#5d6470';

  // ---- Shared by the figures of the Principia: points found from a state, lines told by their letters, and what is measured on them. ----

  const RAD = Math.PI / 180;
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const inner = (a, b) => a[0] * b[0] + a[1] * b[1];
  const outer = (a, b) => a[0] * b[1] - a[1] * b[0];
  const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const unit = (v) => { const n = Math.hypot(...v); return [v[0] / n, v[1] / n]; };
  /** From `a`, `d` along the direction `deg`: 0 looks right and 90 looks up. */
  const polar = (a, deg, d) => [a[0] + Math.cos(deg * RAD) * d, a[1] - Math.sin(deg * RAD) * d];
  /** Where the line through `a` along `u` meets the line through `c` along `v`. */
  const cross = (a, u, c, v) => add(a, u, outer(sub(c, a), v) / outer(u, v));
  /** The foot of the perpendicular let fall from `q` on the line through `a` along `u`. */
  const foot = (q, a, u) => add(a, u, inner(sub(q, a), u) / inner(u, u));
  const area = (...c) => Math.abs(c.reduce((sum, a, i) => sum + outer(a, c[(i + 1) % c.length]), 0)) / 2;
  const curve = (f, from, to, n = 72) => Array.from({ length: n + 1 }, (_, i) => f(from + ((to - from) * i) / n));
  const trace = (points, o = {}) => path(`M ${points.map(([x, y]) => `${at(x)} ${at(y)}`).join(' L ')}`, { 'stroke-linejoin': 'round', ...o });
  const BOLD = { 'stroke-width': 2.6, 'stroke-linecap': 'round' };
  const THIN = { 'stroke-width': 0.8 };
  const DOTS = { 'stroke-width': 0.9, 'stroke-dasharray': '3 4' };
  const WASH = { fill: 'currentColor', 'fill-opacity': 0.1, stroke: 'none' };
  const spot = (a, r = 2.8) => circle(a[0], a[1], r, { fill: 'currentColor', stroke: 'none' });
  const seg = (a, b, o = {}) => line(a[0], a[1], b[0], b[1], o);
  /** A line with its head at `b`. */
  function arrow(a, b, o = {}) {
    const d = far(a, b);
    if (d < 3) return '';
    const u = unit(sub(b, a));
    const h = Math.min(9, d * 0.6);
    const back = add(b, u, -h);
    const n = [-u[1] * h * 0.42, u[0] * h * 0.42];
    return seg(a, back, { 'stroke-width': 2, ...o }) + poly([b, add(back, n), add(back, n, -1)], { fill: 'currentColor', stroke: 'none' });
  }
  /** The force all round an orbit: a stroke at each place, towards the centre, as long as the force is strong. */
  function comb(points, toward, strength, most = 30) {
    const all = points.map(strength); const top = Math.max(...all);
    return tag('g', { opacity: 0.55 }, points.map((q, i) => seg(q, add(q, unit(typeof toward === 'function' ? toward(q) : sub(toward, q)), (most * all[i]) / top), THIN)).join(''));
  }
  const SIDE = { n: [0, -9], s: [0, 20], e: [13, 6], w: [-13, 6], ne: [11, -6], nw: [-11, -6], se: [12, 18], sw: [-12, 18] };
  const num = (v, d = 2) => String(Number(v.toFixed(d)));
  /** What a person would say: «is the greatest», not «is 1 of the greatest»; «twice», not «2 times»; a minus, not a hyphen. */
  const plain = (q) => q
    .replace(/\b(is|es) 1 (?:of|de) /g, '$1 ').replace(/\bes 1 del /g, 'es igual al ').replace(/\b(is|es) 1 (?:times|veces) /g, '$1 ')
    .replace(/\bis (\d+(?:\.\d+)?) of /g, (m, v) => (v > 1 ? `is ${v} times ` : m)).replace(/\bes (\d+(?:\.\d+)?) de(l)? /g, (m, v, l) => (v > 1 ? `es ${v} veces ${l ? 'el ' : ''}` : m))
    .replace(/(^| )2 times /g, '$1twice ').replace(/(^| )-(?=\d)/g, '$1−');
  const LANGS = ['en', 'es-MX'];

  function GEO(spec) {
    const sliders = spec.sliders ?? [];
    const steps = spec.steps;
    const keys = [...sliders.map((c) => c.key), ...(steps ? ['step'] : [])];
    const list = [...sliders, ...(steps ? [{ key: 'step', min: 0, max: steps.max, step: 1, at: steps.at ?? steps.max }] : [])];
    const [w, h] = spec.size;
    const words = (lang) => ({ lang, title: spec.title[lang], back: { en: 'Back', 'es-MX': 'Atrás' }[lang], next: { en: 'Next', 'es-MX': 'Siguiente' }[lang], again: { en: 'From the start', 'es-MX': 'Desde el principio' }[lang], run: { en: 'Run', 'es-MX': 'Correr' }[lang], stop: { en: 'Stop', 'es-MX': 'Parar' }[lang], count: (k, n) => `${Math.ceil(k)} / ${n}` });
    function draw(s) {
      const p = spec.place(s);
      const l = (pairs, o = {}) => pairs.split(' ').map((q) => { const [a, b] = q.match(/[A-Za-z]\d?/g); return seg(p[a], p[b], o); }).join('');
      const body = [spec.draw(p, s, l)].flat(3).filter(Boolean);
      const taken = [];
      const put = typeof spec.put === 'function' ? spec.put(p, s) : spec.put;
      for (const [name, side] of Object.entries(put)) {
        if (!p[name] || !side) continue;
        const d = SIDE[side] ?? side;
        const [x, y] = [p[name][0] + d[0], p[name][1] + d[1]];
        // A letter that would fall on another, or outside the drawing, is left out until there is room for it.
        if (x < 5 || x > w - 5 || y < 12 || y > h - 1 || taken.some(([a, b]) => Math.abs(a - x) < 11 && Math.abs(b - y) < 13)) continue;
        taken.push([x, y]);
        spec.seen?.(name, [x, y]);
        body.push(text(x, y, name[0], { 'font-family': SERIF, 'font-style': 'italic', 'font-size': 17, 'text-anchor': 'middle' }));
      }
      return body.join('');
    }
    const measured = (s) => spec.measure(spec.place(s), s);
    return {
      spec, about: spec.about, size: spec.size, minHeightPx: Math.ceil((448 * h) / w + 56 + 46 * (sliders.length + (steps ? 1 : 0) + (spec.select ? 1 : 0)) + 8), says: true,
      defaults: { ...Object.fromEntries(list.map((c) => [c.key, c.at])), ...(spec.select ? { [spec.select.key]: spec.select.at } : {}) },
      parameters: { ...Object.fromEntries(list.map((c) => [c.key, { type: 'number', min: c.min, max: c.max, default: c.at, step: c.step ?? 1 }])), ...(spec.select ? { [spec.select.key]: { type: 'enum', values: spec.select.values, default: spec.select.at } } : {}) },
      glide: keys, glideMs: spec.glideMs ?? 700, plateLang: 'en',
      text: Object.fromEntries(LANGS.map((lang) => [lang, words(lang)])),
      draw,
      say: (s, t) => plain(spec.say[t.lang](measured(s), s)),
      rows: (s, t) => { const n = measured(s); const head = spec.table[t.lang]; return spec.rows(n, s, t.lang).map((r) => Object.fromEntries(head.map((q, i) => [q, r[i]]))); },
      controls: [
        ...(spec.select ? [{ type: 'select', key: spec.select.key, label: (t) => spec.select[t.lang][0], options: (t) => spec.select.values.map((v, i) => [v, spec.select[t.lang][i + 1]]) }] : []),
        ...sliders.map((c) => ({ type: 'range', key: c.key, min: c.min, max: c.max, step: c.step ?? 1, label: (t) => c[t.lang], value: (t, s) => (c.tell ? c.tell(s[c.key], t.lang) : String(s[c.key])) })),
        ...(steps ? [{ type: 'steps', key: 'step', max: steps.max, everyMs: steps.everyMs ?? 1300, words: (t) => t }] : []),
      ],
      summary: spec.summary,
      plates: spec.plates.map(([id, params, en, es]) => ({ id, params, label: { en, 'es-MX': es } })),
    };
  }

  const C = [166, 160];
  const AX = 126;
  const FIGURE = GEO({
    about: 'The speed of a body in its orbit, by the perpendicular from the focus to the tangent.',
    size: [332, 300],
    title: { en: 'Speed, and the perpendicular', 'es-MX': 'La velocidad y la perpendicular' },
    sliders: [
      { key: 'place', min: 0, max: 180, at: 56, en: 'Place of P', 'es-MX': 'Lugar de P', tell: (v) => `${v}°` },
      { key: 'narrow', min: 5, max: 75, at: 45, en: 'Distance of the foci', 'es-MX': 'Distancia de los focos', tell: (v) => `${v / 100}` },
    ],
    place(s) {
      const e = s.narrow / 100; const b = AX * Math.sqrt(1 - e * e); const on = (d) => [C[0] + AX * Math.cos(d * RAD), C[1] - b * Math.sin(d * RAD)]; const S = [C[0] - AX * e, C[1]]; const P = on(s.place); const t = unit([-AX * Math.sin(s.place * RAD), -b * Math.cos(s.place * RAD)]);
      const Y = foot(S, P, t); const L = 2 * AX * (1 - e * e); const v = Math.sqrt(L / 2 / AX) * (AX / far(S, Y));
      return { S, P, Y, R: add(P, t, 38 * v), on, t, v, L, e };
    },
    put: (p, s) => ({ S: 's', P: polar([0, 6], s.place - 40, 15), Y: polar([0, 6], s.place + 20, 14), R: polar([0, 6], s.place, 14) }),
    measure: (p, s) => { const sp = far(p.S, p.P); return { sp: sp / 10, sy: far(p.S, p.Y) / 10, v: p.v, ring: p.v / Math.sqrt(AX / sp) }; },
    claims: (p, s, n) => [['the speed squared is 2/SP − 1/AC', n.v ** 2, (2 * AX) / (n.sp * 10) - 1]],
    draw: (p, s, l) => [trace(curve(p.on, 0, 360, 120), { 'stroke-width': 1.7 }), seg(p.on(0), p.on(180), THIN), seg(add(p.P, p.t, -34), far(p.P, p.Y) > 38 * p.v ? p.Y : p.R, THIN), l('SP'), l('SY', BOLD), arrow(p.P, p.R, { 'stroke-width': 2.6 }), spot(p.S, 4), spot(p.P, 4)],
    say: {
      en: (n) => `SY is ${num(n.sy, 1)}. The speed PR is ${num(n.ring, 2)} of the speed in a circle at the same distance SP, ${num(n.sp, 1)}.`,
      'es-MX': (n) => `SY mide ${num(n.sy, 1)}. La velocidad PR es ${num(n.ring, 2)} de la de un círculo a la misma distancia SP, ${num(n.sp, 1)}.`,
    },
    table: { en: ['Place of P', 'SP', 'SY', 'Speed'], 'es-MX': ['Lugar de P', 'SP', 'SY', 'Velocidad'] },
    rows(n, s) { return [0, 45, 90, 135, 180].map((d) => { const v = this.measure(this.place({ ...s, place: d }), s); return [`${d}°`, num(v.sp, 1), num(v.sy, 1), num(v.v, 2)]; }); },
    summary: {
      en: 'A body P in an ellipse about the focus S. SY is the perpendicular from the focus to the tangent, and the arrow PR is the speed. In one orbit the speed is reciprocally as SY: where SY is long the body is slow, and where it is short the body is swift. Between orbits the square root of the latus rectum enters too.',
      'es-MX': 'Un cuerpo P en una elipse alrededor del foco S. SY es la perpendicular del foco a la tangente, y la flecha PR es la velocidad. En una misma órbita la velocidad es recíprocamente como SY: donde SY es larga el cuerpo va despacio, y donde es corta va aprisa. Entre órbitas distintas entra además la raíz cuadrada del lado recto.',
    },
    plates: [
      ['far-from-the-focus', {}, 'P far from the focus: SY is long and the speed small.', 'P lejos del foco: SY es larga y la velocidad pequeña.'],
      ['near-the-focus', { place: 150 }, 'P near the focus: SY is short and the speed great.', 'P cerca del foco: SY es corta y la velocidad grande.'],
    ],
  });

  // ---- The channel. The same shape as `acceptFigureChannel` in the figure kit, in plain JavaScript. ----

  function acceptFigureChannel(scope, handlers) {
    const listener = (event) => {
      const { data, source, ports } = event;
      if (source !== scope.parent || ports.length !== 1) return;
      if (data?.type !== 'nauta-press:figure-channel' || data.protocol !== 1) return;
      scope.removeEventListener('message', listener);
      const port = ports[0];
      const send = (method, params) => port.postMessage({ jsonrpc: '2.0', method, params });
      const channel = {
        resize: (params) => send('host:resize', params),
        stateChanged: (params) => send('figure:stateChanged', params),
        captureReady: (params) => send('figure:captureReady', params),
        navigateRef: (params) => send('host:navigateRef', params),
      };
      port.onmessage = ({ data: message }) => {
        if (message?.jsonrpc !== '2.0') return;
        if (message.method === 'figure:init') handlers.onInit(message.params, channel);
        else if (message.method === 'figure:setState') handlers.onSetState(message.params, channel);
      };
    };
    scope.addEventListener('message', listener);
  }

  // ---- What every figure of these editions shares: controls, steps, motion and the report to the page. ----

  const root = document.documentElement;
  const drawing = document.getElementById('drawing');
  const controls = document.getElementById('controls');
  // What the figure says of its state, in the reader's language. A plate serves every language, so it carries letters and no words.
  const said = document.createElement('p');
  said.id = 'said';
  if (FIGURE.says) drawing.after(said);
  const state = { ...FIGURE.defaults };
  let lang = root.lang in FIGURE.text ? root.lang : Object.keys(FIGURE.text)[0];
  let t = FIGURE.text[lang];
  let still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let capturing = false;
  let channel = null;
  let playing = 0;
  let frame = 0;
  const widgets = [];

  const top = (key) => (FIGURE.max?.[key] ? FIGURE.max[key](state) : Infinity);
  function settle() {
    for (const key of Object.keys(FIGURE.max ?? {})) state[key] = Math.min(state[key], top(key));
  }

  function draw(seen = state, phase = 1) {
    drawing.innerHTML = FIGURE.draw(seen, t, phase, FIGURE.from);
    drawing.setAttribute('aria-label', FIGURE.say(state, t));
    if (FIGURE.says) said.textContent = FIGURE.say(state, t);
  }

  function show() {
    draw();
    for (const w of widgets) w();
  }

  function report(announce) {
    channel?.stateChanged({
      params: { ...state },
      tableRows: FIGURE.rows(state, t),
      ...(announce ? { liveAnnouncement: FIGURE.say(state, t) } : {}),
    });
  }

  /** Moves to a new state: at once, or drawing what lies between when the reader has not asked for stillness. */
  function go(changes, announce = true) {
    const before = { ...state };
    Object.assign(state, changes);
    settle();
    cancelAnimationFrame(frame);
    const glide = (FIGURE.glide ?? []).filter((k) => typeof state[k] === 'number' && before[k] !== state[k]);
    if (still || capturing || glide.length === 0) show();
    else {
      for (const w of widgets) w();
      const start = performance.now();
      const long = FIGURE.glideMs ?? 700;
      const tick = (now) => {
        // The first frame can carry a time from just before the start: a motion never goes back beyond where it began.
        const p = Math.min(1, Math.max(0, now - start) / long);
        const e = 1 - (1 - p) ** 3;
        const seen = { ...state };
        for (const k of glide) seen[k] = before[k] + (state[k] - before[k]) * e;
        draw(p < 1 ? seen : state, p);
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }
    report(announce);
  }

  function stop() {
    clearInterval(playing);
    playing = 0;
  }

  const el = (name, props = {}, ...inside) => {
    const e = Object.assign(document.createElement(name), props);
    e.append(...inside);
    return e;
  };

  const MAKE = {
    range(c) {
      const words = el('span');
      const input = el('input', { type: 'range', min: String(c.min), step: String(c.step ?? 1) });
      input.oninput = () => { stop(); cancelAnimationFrame(frame); state[c.key] = Number(input.value); settle(); show(); report(false); };
      input.onchange = () => report(true);
      widgets.push(() => {
        input.max = String(Math.min(c.max ?? Infinity, top(c.key)));
        input.value = String(state[c.key]);
        words.textContent = c.label(t, state);
        input.setAttribute('aria-valuetext', c.value ? c.value(t, state) : String(state[c.key]));
      });
      return el('label', { className: 'range' }, words, input);
    },
    select(c) {
      const words = el('span');
      const input = el('select');
      input.onchange = () => { stop(); go({ [c.key]: input.value, ...(c.also ?? {}) }); };
      widgets.push(() => {
        const list = c.options(t);
        if (input.options.length !== list.length || input.options[0].textContent !== list[0][1]) input.replaceChildren(...list.map(([value, label]) => el('option', { value }, label)));
        input.value = String(state[c.key]);
        words.textContent = c.label(t);
      });
      return el('label', {}, words, input);
    },
    check(c) {
      const words = el('span');
      const input = el('input', { type: 'checkbox' });
      input.onchange = () => { stop(); go({ [c.key]: input.checked }); };
      widgets.push(() => { input.checked = state[c.key]; words.textContent = c.label(t); });
      return el('label', {}, input, words);
    },
    steps(c) {
      const back = el('button', { type: 'button' });
      const next = el('button', { type: 'button' });
      const run = el('button', { type: 'button' });
      const count = el('span', { className: 'count' });
      const last = () => Math.min(c.max ?? Infinity, top(c.key));
      back.onclick = () => { stop(); if (state[c.key] > 0) go({ [c.key]: Math.ceil(state[c.key]) - 1 }); };
      next.onclick = () => { stop(); go({ [c.key]: state[c.key] >= last() ? 0 : Math.floor(state[c.key]) + 1 }); };
      run.onclick = () => {
        if (playing) { stop(); show(); report(true); return; }
        const forward = () => {
          if (state[c.key] >= last()) { stop(); show(); report(true); return; }
          go({ [c.key]: Math.floor(state[c.key]) + 1 }, false);
        };
        if (state[c.key] >= last()) go({ [c.key]: 0 }, false);
        playing = setInterval(forward, c.everyMs ?? 1100);
        forward();
      };
      widgets.push(() => {
        back.textContent = c.words(t).back;
        next.textContent = state[c.key] >= last() ? c.words(t).again : c.words(t).next;
        run.textContent = playing ? c.words(t).stop : c.words(t).run;
        back.setAttribute('aria-disabled', String(state[c.key] <= 0));
        run.hidden = still;
        count.textContent = c.words(t).count(state[c.key], last());
      });
      return el('div', { className: 'steps' }, back, next, run, count);
    },
    goto(c) {
      const b = el('button', { type: 'button' });
      b.onclick = () => { const to = c.to(state); if (to) channel?.navigateRef({ targetNodeId: to }); };
      widgets.push(() => { b.hidden = !channel || !c.to(state); b.textContent = c.label(t, state); });
      return b;
    },
  };

  function write() {
    document.title = t.title;
    root.lang = lang;
  }

  controls.append(...FIGURE.controls.map((c) => MAKE[c.type](c)));
  FIGURE.wire?.({ drawing, state, go, stop, show, report: () => report(true), still: () => still });
  write();
  show();

  acceptFigureChannel(window, {
    onInit(params, opened) {
      channel = opened;
      lang = params.locale;
      t = FIGURE.text[lang];
      capturing = params.mode === 'capture';
      still = still || params.reducedMotion === true;
      root.dataset.theme = params.theme;
      Object.assign(state, params.initialParams);
      settle();
      write();
      show();
      channel.resize({ heightPx: document.querySelector('main').scrollHeight });
      report(false);
    },
    onSetState(params) {
      stop();
      go(params.params, !capturing);
      if (capturing && params.stepId) channel.captureReady({ plateId: params.stepId, svgMarkup: new XMLSerializer().serializeToString(drawing) });
    },
  });

})();
