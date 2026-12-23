// Two areas under a curve as they shrink to a point: they come to be as the squares of their sides.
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

  const NA = [58, 262];
  const TOPE = 228;
  const [LEAN, BEND] = [0.34, 0.0036];
  const FIGURE = GEO({
    about: 'Two areas under a curve as they shrink to a point: they come to be as the squares of their sides.',
    size: [350, 286],
    title: { en: 'Areas and squares of the sides', 'es-MX': 'Áreas y cuadrados de los lados' },
    sliders: [{ key: 'side', min: 2, max: 88, at: 46, en: 'Side AE', 'es-MX': 'Lado AE' }],
    place(s) {
      const AE = (TOPE * s.side) / 100; const AD = AE * 0.6; const k = TOPE / AE;
      const q = (y, bend) => [NA[0] + LEAN * y + bend * y * y, NA[1] - y];
      const t = (y) => [NA[0] + LEAN * y, NA[1] - y]; const o = (y) => [NA[0], NA[1] - y];
      return { A: NA, D: o(AD), E: o(AE), d: o(AD * k), e: o(TOPE), B: q(AD, BEND), C: q(AE, BEND), b: q(AD * k, BEND / k), c: q(TOPE, BEND / k), F: t(AD), G: t(AE), f: t(AD * k), g: t(TOPE), AD, AE, k };
    },
    put: { A: 'sw', e: 'w', d: 'w', E: 'w', D: 'w', c: 'ne', b: 'se', g: 'n', f: [-9, -5], C: 'e', B: 'e', G: [-9, -5], F: [-9, -5] },
    measure: (p) => { const a = (y) => (LEAN * y * y) / 2 + (BEND * y ** 3) / 3; return { areas: (100 * a(p.AD)) / a(p.AE), squares: 100 * (p.AD / p.AE) ** 2, one: a(p.AD) / 100, two: a(p.AE) / 100 }; },
    claims: (p, s) => [['the large curve is like the small', far(p.c, add(NA, sub(p.C, NA), p.k)), 0]],
    draw(p, s) {
      const c = (y1, bend, o) => trace(curve((y) => [NA[0] + LEAN * y + bend * y * y, NA[1] - y], 0, y1, 50), o); const fill = (y1, bend, o) => poly([...curve((y) => [NA[0] + LEAN * y + bend * y * y, NA[1] - y], 0, y1, 40), [NA[0], NA[1] - y1]], { ...WASH, 'fill-opacity': o });
      return [fill(TOPE, BEND / p.k, 0.05), fill(p.AE, BEND, 0.09), fill(p.AD, BEND, 0.12), seg(NA, p.e), seg(p.e, p.c, THIN), seg(p.d, p.b, THIN), seg(p.E, p.C, { 'stroke-width': 1.8 }), seg(p.D, p.B, { 'stroke-width': 1.8 }), seg(NA, p.g, THIN), c(TOPE, BEND / p.k, { 'stroke-width': 1.2 }), c(p.AE, BEND, BOLD)];
    },
    say: {
      en: (n) => `AD is to AE as 60 to 100, and their squares as ${num(n.squares, 0)} to 100. The areas ABD, ACE are as ${num(n.areas, 1)} to 100.`,
      'es-MX': (n) => `AD es a AE como 60 a 100, y sus cuadrados como ${num(n.squares, 0)} a 100. Las áreas ABD, ACE son como ${num(n.areas, 1)} a 100.`,
    },
    table: { en: ['Quantity', 'The less', 'The greater', 'The less, with the greater as 100'], 'es-MX': ['Cantidad', 'La menor', 'La mayor', 'La menor, con la mayor como 100'] },
    rows: (n, s, lang) => [[{ en: 'Areas ABD, ACE', 'es-MX': 'Áreas ABD, ACE' }[lang], num(n.one, 2), num(n.two, 2), num(n.areas, 1)], [{ en: 'Squares of AD, AE', 'es-MX': 'Cuadrados de AD, AE' }[lang], num((s.side * 0.6 * 2.28) ** 2 / 100, 2), num((s.side * 2.28) ** 2 / 100, 2), num(n.squares, 1)]],
    summary: {
      en: 'The line AE and the curve ABC, with the ordinates DB and EC, in heavy lines. In light lines, the same figure magnified so that Ae keeps its length, with the tangent Ag. As B and C come to A, the large curve closes upon its tangent, the areas become triangles, and their ratio becomes that of the squares of the sides. If AE is taken for a time and EC for the speed gained in it, the areas are the spaces described.',
      'es-MX': 'La recta AE y la curva ABC, con las ordenadas DB y EC, en líneas gruesas. En líneas delgadas, la misma figura agrandada de modo que Ae conserve su largo, con la tangente Ag. Al llegar B y C a A, la curva grande se cierra sobre su tangente, las áreas se vuelven triángulos y su razón se vuelve la de los cuadrados de los lados. Si AE se toma por un tiempo y EC por la velocidad ganada en él, las áreas son los espacios recorridos.',
    },
    plates: [
      ['wide', {}, 'The areas ABD and ACE under the curve, and the same figure kept large.', 'Las áreas ABD y ACE bajo la curva, y la misma figura conservada en grande.'],
      ['near-the-start', { side: 14 }, 'Close to A: the large curve Abc almost lies on its tangent Ag.', 'Cerca de A: la curva grande Abc casi descansa en su tangente Ag.'],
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
