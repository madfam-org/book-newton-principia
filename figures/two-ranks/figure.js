// Two figures with a rank of parallelograms in each: part to part as whole to whole.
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

  const TALLNESS = (u) => 1 - 0.35 * u - 0.65 * u * u;
  const ONE = { x: 34, w: 122, h: 122 };
  const TWO = { x: 190, w: 155, h: 144 };
  const BASE = 176;
  const FIGURE = GEO({
    about: 'Two figures with a rank of parallelograms in each: part to part as whole to whole.',
    size: [366, 206],
    title: { en: 'Two ranks of parallelograms', 'es-MX': 'Dos filas de paralelogramos' },
    sliders: [{ key: 'number', min: 2, max: 40, at: 4, en: 'Parallelograms in each', 'es-MX': 'Paralelogramos en cada una' }],
    place: () => ({ A: [ONE.x, BASE], a: [ONE.x, BASE - ONE.h], E: [ONE.x + ONE.w, BASE], c: [ONE.x + ONE.w / 2, BASE - ONE.h * TALLNESS(0.5)], P: [TWO.x, BASE], p: [TWO.x, BASE - TWO.h], T: [TWO.x + TWO.w, BASE], r: [TWO.x + TWO.w / 2, BASE - TWO.h * TALLNESS(0.5)] }),
    put: { A: 's', a: 'nw', E: 's', c: 'ne', P: 's', p: 'nw', T: 's', r: 'ne' },
    measure(p, s) { const n = Math.round(s.number); const sum = (f) => Array.from({ length: n }, (_, i) => (f.w / n) * f.h * TALLNESS((i + 1) / n)).reduce((a, b) => a + b, 0) / 100; const whole = (f) => (f.w * f.h * (1 - 0.175 - 0.65 / 3)) / 100; return { n, one: sum(ONE), two: sum(TWO), a: whole(ONE), b: whole(TWO) }; },
    claims: (p, s, n) => [['the sums are as the figures', n.one / n.two, n.a / n.b]],
    draw(p, s) { const n = Math.round(s.number); return [ONE, TWO].map((f) => [Array.from({ length: n }, (_, i) => { const h = f.h * TALLNESS((i + 1) / n); return tag('rect', { x: f.x + (f.w * i) / n, y: BASE - h, width: f.w / n, height: h, fill: 'currentColor', 'fill-opacity': i === 0 ? 0.24 : 0.09, stroke: 'currentColor', 'stroke-width': n > 16 ? 0.5 : 1 }); }), trace(curve((u) => [f.x + f.w * u, BASE - f.h * TALLNESS(u)], 0, 1), { 'stroke-width': 2.2 }), seg([f.x, BASE], [f.x + f.w, BASE]), seg([f.x, BASE], [f.x, BASE - f.h])]); },
    say: {
      en: (n) => `Each parallelogram on the left is ${num(n.one / n.two, 3)} of its fellow on the right. So is the sum of all ${n.n}, and so is the whole figure.`,
      'es-MX': (n) => `Cada paralelogramo de la izquierda es ${num(n.one / n.two, 3)} de su par de la derecha. Así es la suma de los ${n.n}, y así la figura entera.`,
    },
    table: { en: ['', 'AacE', 'PprT', 'Ratio'], 'es-MX': ['', 'AacE', 'PprT', 'Razón'] },
    rows: (n, s, lang) => [[{ en: 'Sum of the parallelograms', 'es-MX': 'Suma de los paralelogramos' }[lang], num(n.one, 1), num(n.two, 1), num(n.one / n.two, 3)], [{ en: 'The figure', 'es-MX': 'La figura' }[lang], num(n.a, 1), num(n.b, 1), num(n.a / n.b, 3)]],
    summary: {
      en: 'Two figures, AacE and PprT, with the same number of parallelograms in each. The first on the left is to the first on the right as the second to the second, and so with all. The sums are then in that ratio; and as the parallelograms grow narrower the sums become the figures, which are in the same ratio.',
      'es-MX': 'Dos figuras, AacE y PprT, con igual número de paralelogramos en cada una. El primero de la izquierda es al primero de la derecha como el segundo al segundo, y así todos. Las sumas están entonces en esa razón; y al estrecharse los paralelogramos las sumas llegan a ser las figuras, que están en la misma razón.',
    },
    plates: [['four-and-four', {}, 'Four parallelograms in each figure, each in the same ratio to its fellow.', 'Cuatro paralelogramos en cada figura, cada uno en la misma razón con su par.']],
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
