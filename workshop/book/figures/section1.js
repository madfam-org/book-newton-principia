//== inscribed-and-circumscribed
const [X0, Y0, WIDE, HIGH] = [52, 232, 236, 196];
const high = (u) => 1 - 0.35 * u - 0.65 * u * u;
const breaks = (n, unequal) => { const w = Array.from({ length: n }, (_, i) => (unequal ? [0.8, 1.3, 0.75, 1.15][i % 4] : 1)); const all = w.reduce((a, b) => a + b, 0); let x = 0; return [0, ...w.map((v) => (x += v / all))]; };
const FIGURE = GEO({
  about: 'Parallelograms within a curve and about it: more and narrower, until nothing is left between them.',
  size: [340, 262],
  title: { en: 'Within the curve and about it', 'es-MX': 'Dentro de la curva y alrededor' },
  select: { key: 'breadths', values: ['equal', 'unequal'], at: 'equal', en: ['Breadths', 'equal', 'unequal'], 'es-MX': ['Anchos', 'iguales', 'desiguales'] },
  sliders: [{ key: 'number', min: 2, max: 60, at: 4, en: 'Parallelograms', 'es-MX': 'Paralelogramos' }],
  place(s) {
    const n = Math.round(s.number); const b = breaks(n, s.breadths === 'unequal');
    const q = (u, v) => [X0 + WIDE * u, Y0 - HIGH * v];
    const p = { A: q(0, 0), a: q(0, 1), E: q(1, 0), breaks: b };
    if (n === 4) {
      ['B', 'C', 'D'].forEach((c, i) => { p[c] = q(b[i + 1], 0); p[c.toLowerCase()] = q(b[i + 1], high(b[i + 1])); });
      ['l', 'm', 'n', 'o'].forEach((c, i) => { p[c] = q(b[i + 1], high(b[i])); });
      ['K', 'L', 'M'].forEach((c, i) => { p[c] = q(b[i], high(b[i + 1])); });
    }
    if (s.breadths === 'unequal') { const w = Math.max(...b.slice(1).map((v, i) => v - b[i])); p.F = q(w, 0); p.f = q(w, 1); }
    return p;
  },
  put: (p, s) => ({ A: 's', E: 's', a: 'nw', ...(p.F && far(p.F, p.B ?? p.E) > 8 ? { F: 's', f: 'n' } : {}), B: 's', C: 's', D: 's', K: 'w', L: 'w', M: 'w', b: [-8, 17], c: [-8, 17], d: [-8, 17], l: p.f ? [2, -9] : 'ne', m: 'ne', n: 'ne', o: 'ne' }),
  measure(p, s) {
    const b = p.breaks; let [low, up] = [0, 0];
    b.slice(1).forEach((v, i) => { const w = v - b[i]; low += w * high(v); up += w * high(b[i]); });
    const true_ = 1 - 0.175 - 0.65 / 3; return { n: b.length - 1, low: (low / true_) * 100, up: (up / true_) * 100 };
  },
  claims: (p, s, n) => (s.breadths === 'equal' ? [['the difference is the parallelogram on the first breadth', n.up - n.low, (100 / (1 - 0.175 - 0.65 / 3)) / n.n]] : [['within the difference by the greatest breadth', Math.max(0, n.up - n.low - ((p.F[0] - X0) / WIDE) * (100 / (1 - 0.175 - 0.65 / 3))), 0]]),
  draw(p, s) {
    const b = p.breaks; const q = (u, v) => [X0 + WIDE * u, Y0 - HIGH * v]; const thin = { 'stroke-width': b.length > 20 ? 0.5 : 1 };
    return [
      b.slice(1).map((v, i) => { const [x0, y0] = q(b[i], high(b[i])); const [x1, y1] = q(v, high(v)); return tag('rect', { x: x0, y: y1, width: x1 - x0, height: Y0 - y1, fill: 'currentColor', 'fill-opacity': 0.1, stroke: 'currentColor', ...thin }) + tag('rect', { x: x0, y: y0, width: x1 - x0, height: y1 - y0, fill: 'none', stroke: 'currentColor', ...thin }); }),
      p.F ? path(`M ${at(p.a[0])} ${at(p.a[1])} H ${at(p.F[0])} V ${Y0}`, DOTS) : '',
      trace(curve((u) => q(u, high(u)), 0, 1), { 'stroke-width': 2.4 }), seg(p.A, p.E), seg(p.A, p.a),
    ];
  },
  say: {
    en: (n) => `With ${n.n} parallelograms, those within hold ${num(n.low, 1)} for every 100 of the curve, and those about it ${num(n.up, 1)}.`,
    'es-MX': (n) => `Con ${n.n} paralelogramos, los de adentro tienen ${num(n.low, 1)} por cada 100 de la curva, y los de afuera ${num(n.up, 1)}.`,
  },
  table: { en: ['Parallelograms', 'Within', 'About', 'The curve'], 'es-MX': ['Paralelogramos', 'Adentro', 'Afuera', 'La curva'] },
  rows(n, s) { return [4, 10, 20, 40, 60].map((k) => { const v = this.measure(this.place({ ...s, number: k }), s); return [k, num(v.low, 1), num(v.up, 1), 100]; }); },
  summary: {
    en: 'The figure AacE, bounded by a curve, with a row of parallelograms inside it and another that covers it. All that lies between the two rows would fill the first parallelogram, over the breadth AB. As the breadths are made less, that difference becomes less than any given space, and the curve lies between the two.',
    'es-MX': 'La figura AacE, cerrada por una curva, con una fila de paralelogramos adentro y otra que la cubre. Todo lo que queda entre las dos filas llenaría el primer paralelogramo, sobre el ancho AB. Al hacer menores los anchos, esa diferencia llega a ser menor que cualquier espacio dado, y la curva está entre las dos.',
  },
  plates: [
    ['four', { number: 4 }, 'Four parallelograms within the curve acE, and four about it.', 'Cuatro paralelogramos dentro de la curva acE y cuatro alrededor.'],
    ['forty', { number: 40 }, 'Forty parallelograms: the two rows have almost met upon the curve.', 'Cuarenta paralelogramos: las dos filas casi se juntan en la curva.'],
    ['unequal', { number: 4, breadths: 'unequal' }, 'Unequal breadths. The parallelogram FAaf, on the greatest of them, is more than all the difference.', 'Anchos desiguales. El paralelogramo FAaf, sobre el mayor de ellos, es más que toda la diferencia.'],
  ],
});
//== two-ranks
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
//== vanishing-arc
const VA = [38, 40];
const RHO = 150;
const SLANT = [Math.cos(35 * RAD), -Math.sin(35 * RAD)];
const DOWN = [0.1, 1];
const REACH = 290;
const FIGURE = GEO({
  about: 'An arc, its chord and its tangent as the arc vanishes, beside the same figure always kept large.',
  size: [350, 268],
  title: { en: 'The vanishing arc', 'es-MX': 'El arco que se desvanece' },
  sliders: [{ key: 'arc', min: 1, max: 60, at: 46, en: 'Arc ACB', 'es-MX': 'Arco ACB', tell: (v) => `${v}°` }],
  place(s) {
    const on = (d) => [VA[0] + RHO * Math.sin(d * RAD), VA[1] + RHO * (1 - Math.cos(d * RAD))];
    const B = on(s.arc); const D = cross(B, SLANT, VA, [1, 0]); const R = cross(B, SLANT, VA, DOWN);
    const k = REACH / (D[0] - VA[0]); const big = (q) => add(VA, sub(q, VA), k);
    return { A: VA, B, D, R, C: on(s.arc * 0.55), b: big(B), d: big(D), r: big(R), c: big(on(s.arc * 0.55)), k };
  },
  put: { A: 'nw', d: 'n', b: 'se', r: 's', c: 'ne', D: 'n', B: [4, 21], R: 'w', C: [2, 19] },
  measure(p, s) {
    const chord = far(p.A, p.B); const arc = RHO * s.arc * RAD; const segment = (RHO * RHO * (s.arc * RAD - Math.sin(s.arc * RAD))) / 2; const base = area(p.R, p.A, p.B);
    return { angle: s.arc / 2, arc: arc / chord, tangent: far(p.A, p.D) / chord, mid: (base + segment) / base, out: area(p.R, p.A, p.D) / base };
  },
  claims: (p, s, n) => [['BD and bd are parallel', outer(sub(p.d, p.b), sub(p.D, p.B)) / far(p.D, p.B), 0, 1e-6], ['the angle BAD is half the arc', Math.atan2(p.B[1] - VA[1], p.B[0] - VA[0]) / RAD, n.angle]],
  draw(p, s) {
    const arc = (k) => trace(curve((d) => add(VA, [RHO * Math.sin(d * RAD), RHO * (1 - Math.cos(d * RAD))], k), 0, s.arc, 40), { 'stroke-width': k === 1 ? 2.6 : 1.4 });
    return [poly([p.r, p.A, p.d], WASH), seg(p.A, p.d), seg(p.r, p.d, THIN), seg(p.A, p.r, THIN), seg(p.A, p.b, THIN), arc(p.k), seg(p.R, p.D, { 'stroke-width': 1.8 }), seg(p.A, p.B, { 'stroke-width': 1.8 }), seg(p.A, p.D, { 'stroke-width': 1.8 }), seg(p.A, p.R, { 'stroke-width': 1.8 }), arc(1)];
  },
  say: {
    en: (n) => `The angle BAD is ${num(n.angle, 1)}°. With the chord AB as 1, the arc is ${num(n.arc, 4)} and the tangent AD ${num(n.tangent, 3)}.`,
    'es-MX': (n) => `El ángulo BAD es de ${num(n.angle, 1)}°. Con la cuerda AB como 1, el arco es ${num(n.arc, 4)} y la tangente AD ${num(n.tangent, 3)}.`,
  },
  table: { en: ['Quantity', 'With the least as 1'], 'es-MX': ['Cantidad', 'Con la menor como 1'] },
  rows: (n, s, lang) => (lang === 'en' ? [['Chord AB', 1], ['Arc ACB', num(n.arc, 4)], ['Tangent AD', num(n.tangent, 4)], ['Triangle RAB', 1], ['Triangle RACB', num(n.mid, 4)], ['Triangle RAD', num(n.out, 4)]] : [['Cuerda AB', 1], ['Arco ACB', num(n.arc, 4)], ['Tangente AD', num(n.tangent, 4)], ['Triángulo RAB', 1], ['Triángulo RACB', num(n.mid, 4)], ['Triángulo RAD', num(n.out, 4)]]),
  summary: {
    en: 'The arc ACB with its chord AB, its tangent AD and the secant RBD, in heavy lines, near A. In light lines, the same figure magnified so that Ad keeps its length. As B comes to A the small figure vanishes and the large one does not: its arc, chord and tangent close upon each other, and the three triangles become one.',
    'es-MX': 'El arco ACB con su cuerda AB, su tangente AD y la secante RBD, en líneas gruesas, junto a A. En líneas delgadas, la misma figura agrandada de modo que Ad conserve su largo. Al llegar B a A la figura pequeña se desvanece y la grande no: su arco, su cuerda y su tangente se cierran uno sobre otro, y los tres triángulos se vuelven uno.',
  },
  plates: [
    ['wide-arc', { arc: 46 }, 'A wide arc ACB: chord, arc and tangent are plainly unequal.', 'Un arco ACB amplio: la cuerda, el arco y la tangente son claramente desiguales.'],
    ['narrow-arc', { arc: 16 }, 'A narrow arc. In the figure kept large, chord, arc and tangent lie close together.', 'Un arco estrecho. En la figura que se conserva grande, la cuerda, el arco y la tangente casi se juntan.'],
    ['least-arc', { arc: 3 }, 'The arc has almost vanished; the triangles rAb, rAcb and rAd have almost become one.', 'El arco casi se ha desvanecido; los triángulos rAb, rAcb y rAd casi son uno solo.'],
  ],
});
//== lines-about-the-arc
const LA = [104, 50];
const LR = 270;
const FIGURE = GEO({
  about: 'More lines drawn about a vanishing arc, all of them equal to it in the end.',
  size: [340, 170],
  title: { en: 'Lines about the arc', 'es-MX': 'Líneas alrededor del arco' },
  sliders: [{ key: 'arc', min: 1, max: 42, at: 36, en: 'Arc ACB', 'es-MX': 'Arco ACB', tell: (v) => `${v}°` }],
  place(s) {
    const on = (d) => [LA[0] + LR * Math.sin(d * RAD), LA[1] + LR * (1 - Math.cos(d * RAD))]; const B = on(s.arc);
    return { A: LA, B, C: on(s.arc * 0.55), F: cross(B, [1, 0], LA, [-0.45, 1]), G: cross(B, [1, 0], LA, [0.4, 1]), E: cross(B, [-0.34, -1], LA, [1, 0]), D: cross(B, [0.26, -1], LA, [1, 0]) };
  },
  put: { A: 'nw', B: 'se', D: 'ne', F: 'sw', E: 'nw', G: 's', C: [2, -7] },
  measure(p, s) { const arc = LR * s.arc * RAD; return Object.fromEntries([['AD', p.A, p.D], ['AE', p.A, p.E], ['BF', p.B, p.F], ['BG', p.B, p.G], ['AB', p.A, p.B]].map(([k, a, b]) => [k, far(a, b) / arc])); },
  draw: (p, s, l) => [trace(curve((d) => [LA[0] + LR * Math.sin(d * RAD), LA[1] + LR * (1 - Math.cos(d * RAD))], -20, 48, 60), THIN), seg([LA[0] - 20, LA[1]], [320, LA[1]]), l('AF AG BE BD BF'), l('AB', { 'stroke-width': 1.8 }), trace(curve((d) => [LA[0] + LR * Math.sin(d * RAD), LA[1] + LR * (1 - Math.cos(d * RAD))], 0, s.arc, 40), BOLD)],
  say: {
    en: (n) => `With the arc as 1: AD ${num(n.AD, 3)}, AE ${num(n.AE, 3)}, BF ${num(n.BF, 3)}, BG ${num(n.BG, 3)}, and the chord AB ${num(n.AB, 3)}.`,
    'es-MX': (n) => `Con el arco como 1: AD ${num(n.AD, 3)}, AE ${num(n.AE, 3)}, BF ${num(n.BF, 3)}, BG ${num(n.BG, 3)}, y la cuerda AB ${num(n.AB, 3)}.`,
  },
  table: { en: ['Line', 'With the arc ACB as 1'], 'es-MX': ['Línea', 'Con el arco ACB como 1'] },
  rows: (n) => Object.entries(n).map(([k, v]) => [k, num(v, 4)]),
  summary: {
    en: 'The arc ACB and its tangent AD. BF is parallel to the tangent and is cut by lines from A in F and G; lines from B cut the tangent in E and D. When B is far from A the lengths AD, AE, BF, BG, the chord and the arc differ; as B comes to A each of them is to any other as one to one.',
    'es-MX': 'El arco ACB y su tangente AD. BF es paralela a la tangente y la cortan en F y G unas rectas desde A; unas rectas desde B cortan la tangente en E y D. Cuando B está lejos de A los largos AD, AE, BF, BG, la cuerda y el arco son distintos; al llegar B a A cada uno es a cualquier otro como uno a uno.',
  },
  plates: [
    ['wide', {}, 'The abscissas AD, AE, BF and BG about the arc ACB.', 'Las abscisas AD, AE, BF y BG alrededor del arco ACB.'],
    ['narrow', { arc: 9 }, 'With a small arc the lines are nearly equal to it.', 'Con un arco pequeño las líneas son casi iguales a él.'],
  ],
});
//== areas-and-squares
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
//== angle-of-contact
const KA = [70, 40];
const TWO_RHO = 160;
const FIGURE = GEO({
  about: 'How far a curve has left its tangent, by the square of the arc.',
  size: [330, 326],
  title: { en: 'The curve leaves its tangent', 'es-MX': 'La curva deja su tangente' },
  sliders: [{ key: 'reach', min: 6, max: 130, at: 116, en: 'Distance AD', 'es-MX': 'Distancia AD' }],
  place(s) {
    const q = (x) => [KA[0] + x, KA[1] + (x * x) / TWO_RHO]; const on = (x) => { const B = q(x); return { B, D: [B[0], KA[1]], C: [KA[0], B[1]], G: cross(B, [-(B[1] - KA[1]), B[0] - KA[0]], KA, [0, 1]) }; };
    const [m, n] = [on(s.reach), on(s.reach * 0.6)];
    return { A: KA, ...m, b: n.B, d: n.D, c: n.C, g: n.G, J: [KA[0], KA[1] + TWO_RHO] };
  },
  put: { A: 'nw', D: 'n', B: 'e', C: 'w', G: 'w', d: 'n', b: 'se', c: 'w', J: 'w', g: 'w' },
  measure: (p) => ({ squares: (far(p.A, p.B) / far(p.A, p.b)) ** 2, falls: far(p.B, p.D) / far(p.b, p.d), gj: far(p.G, p.J) / 10 }),
  claims: (p) => [['the square of AB is AG by BD', far(p.A, p.B) ** 2, far(p.A, p.G) * far(p.B, p.D)], ['and of Ab', far(p.A, p.b) ** 2, far(p.A, p.g) * far(p.b, p.d)]],
  draw: (p, s, l) => [seg([KA[0] - 14, KA[1]], [KA[0] + 230, KA[1]]), trace(curve((x) => [KA[0] + x, KA[1] + (x * x) / TWO_RHO], 0, 150, 60), { 'stroke-width': 2 }), l('AG'), l('AB Ab BG bg', THIN), l('BC bc', THIN), l('BD bd', BOLD), seg([KA[0] - 4, p.J[1]], [KA[0] + 4, p.J[1]], { 'stroke-width': 2 })],
  say: {
    en: (n) => `The square of AB is ${num(n.squares, 2)} times the square of Ab, and BD is ${num(n.falls, 2)} times bd. JG is ${num(n.gj, 1)}.`,
    'es-MX': (n) => `El cuadrado de AB es ${num(n.squares, 2)} veces el de Ab, y BD es ${num(n.falls, 2)} veces bd. JG mide ${num(n.gj, 1)}.`,
  },
  table: { en: ['Quantity', 'Measure'], 'es-MX': ['Cantidad', 'Medida'] },
  rows: (n, s, lang) => (lang === 'en' ? [['Square of AB, with the square of Ab as 1', num(n.squares, 3)], ['BD, with bd as 1', num(n.falls, 3)], ['JG', num(n.gj, 2)]] : [['Cuadrado de AB, con el de Ab como 1', num(n.squares, 3)], ['BD, con bd como 1', num(n.falls, 3)], ['JG', num(n.gj, 2)]]),
  summary: {
    en: 'The curve AB leaves its tangent AD in A. BG is drawn square to the chord AB and meets AG, square to the tangent, in G; bg and g are drawn in the same way for a nearer point b. The square of each chord is AG taken as many times as BD. As B and b come to A, G and g come to J, and the falls BD and bd are as the squares of the chords.',
    'es-MX': 'La curva AB deja en A a su tangente AD. BG se traza perpendicular a la cuerda AB y encuentra a AG, perpendicular a la tangente, en G; bg y g se trazan igual para un punto b más cercano. El cuadrado de cada cuerda es AG tomada tantas veces como BD. Al llegar B y b a A, G y g llegan a J, y las caídas BD y bd son como los cuadrados de las cuerdas.',
  },
  plates: [
    ['far', {}, 'The falls BD and bd from the tangent, with the lines BG and bg square to the chords.', 'Las caídas BD y bd desde la tangente, con las rectas BG y bg perpendiculares a las cuerdas.'],
    ['near', { reach: 48 }, 'Nearer to A: G and g have almost come to J.', 'Más cerca de A: G y g casi han llegado a J.'],
  ],
});
//== degrees-of-contact
const DA = [40, 44];
const SPAN = 270;
const FIGURE = GEO({
  about: 'Curves that leave the same tangent by different powers of the distance, compared with a circle ever nearer to the point of contact.',
  size: [340, 236],
  title: { en: 'Angles of contact, one within another', 'es-MX': 'Ángulos de contacto, uno dentro de otro' },
  sliders: [
    { key: 'power', min: 1.2, max: 4, step: 0.1, at: 3, en: 'DB as this power of AD', 'es-MX': 'DB como esta potencia de AD' },
    { key: 'reach', min: 5, max: 100, step: 5, at: 80, en: 'Distance AD', 'es-MX': 'Distancia AD', tell: (v) => `${v / 100}` },
  ],
  place(s) { const q = (x, n) => [DA[0] + SPAN * x, DA[1] + 170 * x ** n]; const x = s.reach / 100; return { A: DA, D: [DA[0] + SPAN * x, DA[1]], B: q(x, s.power), O: q(x, 2) }; },
  put: (p, s) => ({ A: 'nw', D: 'n', B: s.power > 2 ? [15, 0] : 'sw' }),
  measure: (p, s) => ({ n: s.power, x: s.reach / 100, ratio: (s.reach / 100) ** (s.power - 2) }),
  draw: (p, s) => [seg([DA[0] - 16, DA[1]], [DA[0] + SPAN + 14, DA[1]]), trace(curve((x) => [DA[0] + SPAN * x, DA[1] + 170 * x ** 2], 0, 1), DOTS), trace(curve((x) => [DA[0] + SPAN * x, DA[1] + 170 * x ** s.power], 0, 1), { 'stroke-width': 2.2 }), seg(p.D, p.O, THIN), seg(p.D, p.B, BOLD), circle(...p.O, 3.2, { fill: '#fafbfc' }), spot(p.B, 3.4)],
  say: {
    en: (n) => (Math.abs(n.n - 2) < 0.01 ? 'DB is as the square of AD: the curve bends as a circle does.' : `At the distance ${n.x}, DB is ${num(n.ratio, n.ratio < 0.1 ? 4 : 2)} of the fall of the dotted curve, which bends as a circle.`),
    'es-MX': (n) => (Math.abs(n.n - 2) < 0.01 ? 'DB es como el cuadrado de AD: la curva se dobla como un círculo.' : `A la distancia ${n.x}, DB es ${num(n.ratio, n.ratio < 0.1 ? 4 : 2)} de la caída de la curva punteada, que se dobla como un círculo.`),
  },
  table: { en: ['Distance AD', 'DB, with that of a circle as 1'], 'es-MX': ['Distancia AD', 'DB, con la de un círculo como 1'] },
  rows: (n) => [1, 0.1, 0.01, 0.001].map((x) => [x, num(x ** (n.n - 2), n.n > 2 ? 9 : 2)]),
  summary: {
    en: 'The line AD touches in A two curves. The dotted one falls from it as the square of the distance, as a circle does. The other falls as the power that is chosen. With a power above two its fall, near A, becomes as small a part of the circle’s as we please, and no circle can pass between it and the tangent; with a power below two its fall becomes as many times the circle’s as we please.',
    'es-MX': 'La recta AD toca en A dos curvas. La punteada cae de ella como el cuadrado de la distancia, igual que un círculo. La otra cae como la potencia que se elija. Con una potencia mayor que dos, su caída cerca de A llega a ser una parte tan pequeña de la del círculo como se quiera, y ningún círculo pasa entre ella y la tangente; con una menor que dos, su caída llega a ser tantas veces la del círculo como se quiera.',
  },
  plates: [
    ['cube', {}, 'DB as the cube of AD, beside the dotted curve that bends as a circle does.', 'DB como el cubo de AD, junto a la curva punteada, que se dobla como un círculo.'],
    ['three-halves', { power: 1.5, reach: 40 }, 'DB as the square root of the cube of AD: the curve falls faster than any circle.', 'DB como la raíz cuadrada del cubo de AD: la curva cae más aprisa que cualquier círculo.'],
  ],
});
