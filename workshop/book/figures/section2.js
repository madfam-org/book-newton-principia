//== equal-areas
const S = [44, 272];
const A = [276, 272];
const PACE = 76;
const PULL = 24.5 * 232 * 232;
/** The corners of the path when the centre strikes at `parts` moments in each of the five times. */
function sides(parts) {
  const list = [A]; const free = [];
  // The first side already leans in by half a stroke, so that few strokes and many follow one curve.
  let v = [-PULL / 232 / 232 / 2 / parts, -PACE];
  for (let i = 0; i < 5 * parts; i += 1) {
    const from = list[i];
    if (i > 0) { free[i + 1] = add(from, v, 1 / parts); v = add(v, unit(sub(S, from)), PULL / inner(sub(from, S), sub(from, S)) / parts); }
    list.push(add(from, v, 1 / parts));
  }
  return { list, free };
}
const FIGURE = GEO({
  about: 'A body struck towards a fixed centre at equal times: the triangles it leaves behind are all equal.',
  size: [350, 296],
  title: { en: 'Equal areas in equal times', 'es-MX': 'Áreas iguales en tiempos iguales' },
  sliders: [{ key: 'parts', min: 1, max: 12, at: 1, en: 'Strokes in each time', 'es-MX': 'Golpes en cada tiempo' }],
  steps: { max: 5, at: 5, everyMs: 900 },
  place(s) {
    const n = Math.round(s.parts); const { list, free } = sides(n); const p = { S, list, free, n };
    [...'ABCDEF'].forEach((c, i) => { if (i <= Math.ceil(s.step)) p[c] = list[i * n]; });
    if (n === 1) { [...'cdef'].forEach((c, i) => { if (i + 2 <= Math.ceil(s.step)) p[c] = free[i + 2]; }); if (s.step >= 2) p.V = add(sub(list[0], list[1]), list[2]); if (s.step >= 5) p.Z = add(sub(list[3], list[4]), list[5]); }
    return p;
  },
  put: { S: 'sw', A: 'se', B: 'e', C: 'e', D: 'ne', E: 'n', F: 'nw', c: 'e', d: 'ne', e: 'ne', f: 'nw', V: 'w', Z: 's' },
  measure(p, s) { const k = Math.min(Math.round(s.step), 5) * p.n; const each = Array.from({ length: k }, (_, i) => area(S, p.list[i], p.list[i + 1]) / 100); return { k, each, sum: each.reduce((a, b) => a + b, 0), time: Math.round(s.step) }; },
  claims: (p, s, n) => [...n.each.map((v, i) => [`triangle ${i + 1} is equal to the first`, v, n.each[0]]), ...(p.V ? [['BV looks to the centre', outer(sub(p.V, p.B), sub(S, p.B)), 0, 1e-6]] : [])],
  draw(p, s) {
    const last = s.step * p.n; const whole = Math.floor(last + 1e-9); const pts = p.list.slice(0, whole + 1); const out = [];
    if (last > whole) pts.push(mix(p.list[whole], p.list[whole + 1], last - whole));
    pts.slice(1).forEach((q, i) => out.push(poly([S, pts[i], q], { fill: 'currentColor', 'fill-opacity': i % 2 ? 0.05 : 0.15, stroke: 'currentColor', 'stroke-width': p.n > 3 ? 0.4 : 0.8 })));
    if (p.n === 1) for (let i = 2; i <= whole; i += 1) out.push(seg(p.list[i - 1], p.free[i], DOTS), seg(p.free[i], p.list[i], DOTS));
    if (p.V) out.push(seg(p.A, p.V, DOTS), seg(p.V, p.C, DOTS), arrow(p.B, p.V));
    if (p.Z) out.push(seg(p.D, p.Z, DOTS), seg(p.Z, p.F, DOTS), arrow(p.E, p.Z));
    return [out, trace(pts, { 'stroke-width': 2.4 }), pts.length < 2 ? spot(A, 4) : spot(pts[pts.length - 1], 4), spot(S, 3.4)];
  },
  say: {
    en: (n) => (n.k === 0 ? 'The body is at A, with the motion that would carry it to B.' : `In ${n.time} equal times, ${n.k === 1 ? 'one triangle' : `${n.k} equal triangles`} of ${num(n.each[0], 1)}: ${num(n.sum, 0)} in all.`),
    'es-MX': (n) => (n.k === 0 ? 'El cuerpo está en A, con el movimiento que lo llevaría a B.' : `En ${n.time} tiempos iguales, ${n.k === 1 ? 'un triángulo' : `${n.k} triángulos iguales`} de ${num(n.each[0], 1)}: ${num(n.sum, 0)} en total.`),
  },
  table: { en: ['Triangle', 'Side described', 'Area'], 'es-MX': ['Triángulo', 'Lado recorrido', 'Área'] },
  rows(n, s) { const p = this.place({ ...s, parts: 1, step: 5 }); return [...'ABCDE'].map((c, i) => [`S${c}${'BCDEF'[i]}`, num(far(p.list[i], p.list[i + 1]) / 10, 1), num(area(S, p.list[i], p.list[i + 1]) / 100, 1)]); },
  summary: {
    en: 'A body goes from A to B in one time. Left alone it would go on to c in the next; but in B it is struck towards the centre S, along BV, and goes to C. Then cC is parallel to SB, and the triangle SBC is equal to SBc, and so to SAB. The same is done in C, D and E, and all the triangles are equal. With more strokes in each time the sides become a curve, and the areas remain as the times.',
    'es-MX': 'Un cuerpo va de A a B en un tiempo. Solo, en el siguiente seguiría hasta c; pero en B recibe un golpe hacia el centro S, a lo largo de BV, y va a C. Entonces cC es paralela a SB, y el triángulo SBC es igual a SBc, y así a SAB. Lo mismo se hace en C, D y E, y todos los triángulos son iguales. Con más golpes en cada tiempo los lados se vuelven una curva, y las áreas siguen siendo como los tiempos.',
  },
  plates: [
    ['five-times', {}, 'Five equal times: the triangles SAB, SBC, SCD, SDE and SEF are equal.', 'Cinco tiempos iguales: los triángulos SAB, SBC, SCD, SDE y SEF son iguales.'],
    ['first-stroke', { step: 2 }, 'The first stroke. Without it the body would go to c; with it, to C.', 'El primer golpe. Sin él el cuerpo iría a c; con él, a C.'],
    ['many-strokes', { parts: 10 }, 'Ten strokes in each time: the path is almost a curve, and the triangles are still equal.', 'Diez golpes en cada tiempo: el camino es casi una curva, y los triángulos siguen siendo iguales.'],
  ],
});
//== forces-in-circles
const S = [170, 152];
const NEAR = 56;
const POWER = { none: 0, half: 0.5, one: 1, sesqui: 1.5, two: 2 };
const FIGURE = GEO({
  about: 'Two bodies in two circles: from their distances and their times, their forces.',
  size: [340, 304],
  title: { en: 'Forces in two circles', 'es-MX': 'Fuerzas en dos círculos' },
  select: { key: 'power', values: ['none', 'half', 'one', 'sesqui', 'two'], at: 'sesqui', en: ['Times', 'equal', 'as the square roots', 'as the distances', 'as in the heavens', 'as the squares'], 'es-MX': ['Tiempos', 'iguales', 'como las raíces', 'como las distancias', 'como en los cielos', 'como los cuadrados'] },
  sliders: [
    { key: 'outer', min: 1.2, max: 2.4, step: 0.1, at: 2, en: 'Outer distance', 'es-MX': 'Distancia de afuera' },
    { key: 'time', min: 0, max: 100, at: 40, en: 'Time', 'es-MX': 'Tiempo', tell: (v) => `${v / 100}` },
  ],
  glideMs: 1200,
  place(s) { const period = s.outer ** POWER[s.power]; return { S, a: polar(S, 90 - 3.6 * s.time, NEAR), b: polar(S, 90 - (3.6 * s.time) / period, NEAR * s.outer) }; },
  put: { S: 'w' },
  measure(p, s) { const n = POWER[s.power]; const q = s.outer; return { q, n, time: q ** n, speed: q ** (1 - n), force: q ** (1 - 2 * n) }; },
  claims: (p, s, n) => [['the force is as the square of the speed, by the distance', n.speed ** 2 / n.q, n.force]],
  draw(p, s) {
    const f = s.outer ** (1 - 2 * POWER[s.power]); const pie = (q, r, turn) => (turn < 0.5 ? '' : poly([S, ...curve((d) => polar(S, 90 - d, r), 0, Math.min(360, turn), 60)], { ...WASH, 'fill-opacity': 0.08 }));
    const pull = (q, k) => arrow(q, add(q, unit(sub(S, q)), 34 * k), { 'stroke-width': 2.2 });
    return [pie(p.b, NEAR * s.outer, (3.6 * s.time) / s.outer ** POWER[s.power]), pie(p.a, NEAR, 3.6 * s.time), circle(...S, NEAR), circle(...S, NEAR * s.outer), seg(S, polar(S, 90, NEAR * s.outer), THIN), pull(p.a, 1), pull(p.b, f), spot(p.a, 5), spot(p.b, 5), spot(S, 3)];
  },
  say: {
    en: (n) => `At ${num(n.q, 1)} times the distance, the outer body takes ${Math.abs(n.time - 1) < 1e-9 ? 'as long' : `${num(n.time)} times as long`}, and its force is ${num(n.force)} of the inner one’s.`,
    'es-MX': (n) => `A ${num(n.q, 1)} veces la distancia, el cuerpo de afuera tarda ${Math.abs(n.time - 1) < 1e-9 ? 'lo mismo' : `${num(n.time)} veces lo que el otro`}, y su fuerza es ${num(n.force)} de la del de adentro.`,
  },
  table: { en: ['Body', 'Distance', 'Time of a turn', 'Speed', 'Force'], 'es-MX': ['Cuerpo', 'Distancia', 'Tiempo de una vuelta', 'Velocidad', 'Fuerza'] },
  rows: (n, s, lang) => [[{ en: 'Inner', 'es-MX': 'Adentro' }[lang], 1, 1, 1, 1], [{ en: 'Outer', 'es-MX': 'Afuera' }[lang], num(n.q, 1), num(n.time), num(n.speed), num(n.force, 3)]],
  summary: {
    en: 'Two bodies go round the same centre S, each at its own steady speed. The arrows are the forces that hold them. If the times of a turn are equal the outer force is the greater; if they are as the square roots of the distances the forces are equal; if the squares of the times are as the cubes of the distances, as in the planets, the forces are reciprocally as the squares of the distances.',
    'es-MX': 'Dos cuerpos giran alrededor del mismo centro S, cada uno a su velocidad constante. Las flechas son las fuerzas que los retienen. Si los tiempos de una vuelta son iguales, la fuerza de afuera es la mayor; si son como las raíces cuadradas de las distancias, las fuerzas son iguales; si los cuadrados de los tiempos son como los cubos de las distancias, como en los planetas, las fuerzas son recíprocamente como los cuadrados de las distancias.',
  },
  plates: [
    ['as-in-the-heavens', {}, 'Times as in the planets: at twice the distance, a quarter of the force.', 'Tiempos como los de los planetas: al doble de distancia, un cuarto de la fuerza.'],
    ['equal-times', { power: 'none' }, 'Equal times: at twice the distance, twice the force.', 'Tiempos iguales: al doble de distancia, el doble de fuerza.'],
  ],
});
//== finding-the-centre
const O = [150, 140];
const [AX, BX] = [122, 92];
const on = (d) => [O[0] + AX * Math.cos(d * RAD), O[1] - BX * Math.sin(d * RAD)];
const way = (d) => [-AX * Math.sin(d * RAD), -BX * Math.cos(d * RAD)];
const FIGURE = GEO({
  about: 'From the speeds of a body at three places of its orbit, the centre of its force.',
  size: [340, 286],
  title: { en: 'To find the centre', 'es-MX': 'Hallar el centro' },
  sliders: [{ key: 'where', min: -90, max: 40, at: -70, en: 'Where the centre lies', 'es-MX': 'Dónde está el centro' }],
  steps: { max: 3, at: 3 },
  place(s) {
    const S = [O[0] + s.where, O[1] + 4]; const [dp, dq, dr] = [-74, 4, 78]; const [P, Q, R] = [dp, dq, dr].map(on); const [tp, tq, tr] = [dp, dq, dr].map(way);
    // The speed is reciprocally as the perpendicular from the centre to the tangent, so these perpendiculars are as the speeds inversely.
    const up = (q, t) => add(q, sub(S, foot(S, q, t)), 0.36);
    const [A, B, C] = [up(P, tp), up(Q, tq), up(R, tr)];
    return { S, P, Q, R, T: cross(P, tp, Q, tq), V: cross(R, tr, Q, tq), A, B, C, D: cross(A, tp, B, tq), E: cross(C, tr, B, tq), dist: [[P, tp], [Q, tq], [R, tr]].map(([q, t]) => far(S, foot(S, q, t))) };
  },
  put: (p, s) => ({ P: 's', Q: 'e', R: 'n', T: 'se', V: 'ne', ...(s.step > 0 ? { A: 'nw', B: [-10, -4], C: 'sw' } : {}), ...(s.step > 1 ? { D: [10, -5], E: [10, 16] } : {}), ...(s.step > 2 ? { S: 'w' } : {}) }),
  measure: (p) => ({ speeds: p.dist.map((d) => (100 * Math.min(...p.dist)) / d), pa: far(p.P, p.A) / 10, qb: far(p.Q, p.B) / 10, rc: far(p.R, p.C) / 10 }),
  claims: (p) => [['S, D and T are in one line', outer(sub(p.D, p.S), sub(p.T, p.S)) / 1e4, 0, 1e-9], ['S, E and V are in one line', outer(sub(p.E, p.S), sub(p.V, p.S)) / 1e4, 0, 1e-9]],
  draw: (p, s, l) => [trace(curve(on, 0, 360, 90)), l('PT TV VR'), s.step > 0 ? l('PA QB RC', { ...BOLD, opacity: Math.min(1, s.step) }) : '', s.step > 1 ? tag('g', { opacity: Math.min(1, s.step - 1) }, l('AD DE EC')) : '', s.step > 2 ? tag('g', { opacity: s.step - 2 }, l('TS VS', { 'stroke-width': 1.6 }) + spot(p.S, 4)) : '', spot(p.P), spot(p.Q), spot(p.R)],
  say: {
    en: (n, s) => [`The speeds in P, Q and R are as ${n.speeds.map((v) => num(v, 0)).join(', ')}.`, `The perpendiculars are as the speeds inversely: PA ${num(n.pa, 1)}, QB ${num(n.qb, 1)}, RC ${num(n.rc, 1)}.`, 'Through A, B and C, lines square to the perpendiculars meet in D and E.', 'TD and VE, produced, meet in S: that is the centre of the force.'][Math.round(s.step)],
    'es-MX': (n, s) => [`Las velocidades en P, Q y R son como ${n.speeds.map((v) => num(v, 0)).join(', ')}.`, `Las perpendiculares son al revés que las velocidades: PA ${num(n.pa, 1)}, QB ${num(n.qb, 1)}, RC ${num(n.rc, 1)}.`, 'Por A, B y C, unas rectas perpendiculares a ellas se encuentran en D y E.', 'TD y VE, prolongadas, se encuentran en S: ése es el centro de la fuerza.'][Math.round(s.step)],
  },
  table: { en: ['Place', 'Speed, with the greatest as 100', 'Perpendicular'], 'es-MX': ['Lugar', 'Velocidad, con la mayor como 100', 'Perpendicular'] },
  rows: (n) => [['P', num(n.speeds[0], 0), num(n.pa, 1)], ['Q', num(n.speeds[1], 0), num(n.qb, 1)], ['R', num(n.speeds[2], 0), num(n.rc, 1)]],
  summary: {
    en: 'An orbit with its tangents in P, Q and R, which meet in T and V. On each tangent a perpendicular is raised, longer where the body is slower. Lines through their ends A, B, C, parallel to the tangents, meet in D and E. The lines TD and VE meet in S, the centre of the force.',
    'es-MX': 'Una órbita con sus tangentes en P, Q y R, que se encuentran en T y V. En cada tangente se levanta una perpendicular, más larga donde el cuerpo va más despacio. Las rectas por sus extremos A, B, C, paralelas a las tangentes, se encuentran en D y E. Las rectas TD y VE se encuentran en S, el centro de la fuerza.',
  },
  plates: [
    ['the-centre', {}, 'The perpendiculars PA, QB, RC, the lines AD, DBE, EC, and the centre S where TD and VE meet.', 'Las perpendiculares PA, QB, RC, las rectas AD, DBE, EC, y el centro S donde se encuentran TD y VE.'],
    ['perpendiculars', { step: 1 }, 'The tangents in P, Q and R, and the perpendiculars raised on them.', 'Las tangentes en P, Q y R, y las perpendiculares levantadas en ellas.'],
  ],
});
//== measure-of-force
const O = [176, 176];
const [AX, BX] = [138, 122];
const S = [98, 176];
const on = (d) => [O[0] + AX * Math.cos(d * RAD), O[1] - BX * Math.sin(d * RAD)];
const FIGURE = GEO({
  about: 'The small lines that measure a central force in any orbit, as the arc PQ is made less.',
  size: [340, 214],
  title: { en: 'The measure of the force', 'es-MX': 'La medida de la fuerza' },
  sliders: [
    { key: 'arc', min: 2, max: 45, at: 20, en: 'Arc PQ', 'es-MX': 'Arco PQ' },
    { key: 'place', min: 15, max: 110, at: 44, en: 'Place of P', 'es-MX': 'Lugar de P' },
  ],
  place(s) {
    const P = on(s.place); const Q = on(s.place + s.arc); const t = [-AX * Math.sin(s.place * RAD), -BX * Math.cos(s.place * RAD)];
    const R = cross(Q, sub(P, S), P, t);
    return { S, P, Q, R, T: foot(Q, S, sub(P, S)), Y: foot(S, P, t), Z: add(P, unit(t), -52), t, A: on(0) };
  },
  put: { S: 's', P: 'ne', Q: [-11, 14], R: 'ne', T: [6, 18], Y: 'nw', Z: 'e', A: 's' },
  measure(p, s) {
    const u = s.place * RAD; const bend = ((AX * Math.sin(u)) ** 2 + (BX * Math.cos(u)) ** 2) ** 1.5 / (AX * BX); const sy = far(S, p.Y); const pv = (2 * bend * sy) / far(S, p.P);
    const now = (far(S, p.P) * far(p.Q, p.T)) ** 2 / far(p.Q, p.R);
    return { part: (100 * now) / (sy * sy * pv), sp: far(S, p.P) / 10, qt: far(p.Q, p.T) / 10, qr: far(p.Q, p.R) / 10, sy: sy / 10, pv: pv / 10 };
  },
  claims: (p, s, n) => (s.arc === 2 ? [['the solid comes to SY² × PV', n.part, 100, 0.04]] : []),
  draw: (p, s, l) => [trace(curve(on, 0, 180, 80), { 'stroke-width': 1.6 }), seg(on(0), on(180)), seg(add(p.Y, unit(p.t), 16), p.Z), l('SP'), l('SQ SY', DOTS), poly([S, p.P, ...curve(on, s.place, s.place + s.arc, 24)], WASH), l('QR QT', BOLD), spot(S, 3)],
  say: {
    en: (n) => `The solid SP² × QT² ÷ QR is ${num(n.part, 1)}. With P and Q together it is 100, and the force is reciprocally as that.`,
    'es-MX': (n) => `El sólido SP² × QT² ÷ QR es ${num(n.part, 1)}. Con P y Q juntos es 100, y la fuerza es recíprocamente como él.`,
  },
  table: { en: ['Line', 'Length'], 'es-MX': ['Línea', 'Largo'] },
  rows: (n) => [['SP', num(n.sp, 2)], ['QT', num(n.qt, 2)], ['QR', num(n.qr, 2)], ['SY', num(n.sy, 2)], ['PV', num(n.pv, 2)]],
  summary: {
    en: 'A body P in an orbit about S, and the next place Q. ZPR touches the orbit in P. QR, parallel to SP, is how far the force has drawn the body from the tangent; QT, square to SP, gives with SP the area described, which is the time. The square of the time divided by QR measures how weak the force is, when Q comes to P. SY is the perpendicular from the centre to the tangent.',
    'es-MX': 'Un cuerpo P en una órbita alrededor de S, y el lugar siguiente Q. ZPR toca la órbita en P. QR, paralela a SP, es cuánto ha apartado la fuerza al cuerpo de la tangente; QT, perpendicular a SP, da con SP el área recorrida, que es el tiempo. El cuadrado del tiempo dividido entre QR mide qué tan débil es la fuerza, cuando Q llega a P. SY es la perpendicular del centro a la tangente.',
  },
  plates: [
    ['the-lines', {}, 'The lines QR and QT, by which the force in P is measured, and the perpendicular SY.', 'Las líneas QR y QT, con que se mide la fuerza en P, y la perpendicular SY.'],
    ['arc-made-less', { arc: 8 }, 'The arc PQ made less.', 'El arco PQ, más pequeño.'],
  ],
});
//== circle-and-any-centre
const O = [168, 170];
const RAY = 124;
const FIGURE = GEO({
  about: 'A body in a circle, with the centre of force anywhere within it: how the force changes round the circle.',
  size: [340, 316],
  title: { en: 'A circle, and any centre', 'es-MX': 'Un círculo y cualquier centro' },
  sliders: [
    { key: 'place', min: 20, max: 160, at: 42, en: 'Place of P', 'es-MX': 'Lugar de P' },
    { key: 'off', min: 0, max: 100, at: 58, en: 'Distance of S from the middle', 'es-MX': 'Distancia de S al medio' },
  ],
  place(s) {
    const S = [O[0] - RAY * (s.off / 100) * 0.97, O[1] + RAY * (s.off / 100) * 0.24]; const P = polar(O, s.place, RAY); const Q = polar(O, s.place + 13, RAY); const t = [-Math.sin(s.place * RAD), -Math.cos(s.place * RAD)];
    const other = (q, u) => add(q, u, (-2 * inner(sub(q, O), u)) / inner(u, u)); const u = unit(sub(S, P)); const V = other(P, u); const L = other(Q, u);
    const T = foot(Q, P, u);
    return { S, P, Q, V, L, R: cross(Q, u, P, t), T, Z: cross(Q, sub(T, Q), P, t), Y: foot(S, P, t), A: add(O, sub(O, V)), t };
  },
  put: { S: 's', P: 'e', V: 'w', A: 'e', Q: [-12, 4], R: [13, 0], T: [2, 20], L: 'w', Y: 'n', Z: 'ne' },
  measure(p, s) { const d = (RAY * s.off) / 100; const f = (q) => { const u = unit(sub(p.S, q)); return 1 / (inner(sub(p.S, q), sub(p.S, q)) * (-2 * inner(sub(q, O), u)) ** 3); }; const least = 1 / ((RAY + d) ** 2 * (2 * RAY) ** 3); return { f, times: f(p.P) / least, sp: far(p.S, p.P) / 10, pv: far(p.P, p.V) / 10 }; },
  claims: (p) => [['PV is to AV as SY to SP', far(p.P, p.V) / (2 * RAY), far(p.S, p.Y) / far(p.S, p.P)], ['RP² is QR by RL', far(p.R, p.P) ** 2, far(p.Q, p.R) * far(p.R, p.L)]],
  draw(p, s, l) {
    const n = this.measure(p, s);
    return [s.off < 92 ? comb(curve((d) => polar(O, d, RAY), 0, 355, 71), p.S, n.f, 34) : '', circle(...O, RAY, { 'stroke-width': 1.6 }), seg(add(p.Y, p.t, 14), add(p.P, p.t, -40)), l('PV LR'), l('VA', THIN), l('PA SY', DOTS), l('QT', { 'stroke-width': 2 }), seg(p.Q, p.R, { 'stroke-width': 2.6 }), far(p.Q, p.Z) < 160 ? seg(p.Q, p.Z, THIN) : '', spot(p.S, 4), spot(p.P, 4)];
  },
  say: {
    en: (n) => `SP is ${num(n.sp, 1)} and the chord PV is ${num(n.pv, 1)}. The force in P is ${num(n.times, n.times < 10 ? 2 : 0)} times the least in this circle.`,
    'es-MX': (n) => `SP mide ${num(n.sp, 1)} y la cuerda PV, ${num(n.pv, 1)}. La fuerza en P es ${num(n.times, n.times < 10 ? 2 : 0)} veces la menor de este círculo.`,
  },
  table: { en: ['Place of P', 'SP', 'PV', 'Force, with the least as 1'], 'es-MX': ['Lugar de P', 'SP', 'PV', 'Fuerza, con la menor como 1'] },
  rows(n, s) { return [20, 55, 90, 125, 160].map((d) => { const v = this.measure(this.place({ ...s, place: d }), s); return [`${d}°`, num(v.sp, 1), num(v.pv, 1), num(v.times, 2)]; }); },
  summary: {
    en: 'A body P goes round a circle, drawn always to a point S that need not be its middle. PV is the chord through S and VA the diameter. The short strokes round the circle show the force at each place, longer where it is stronger. It is reciprocally as the square of SP and the cube of PV together. With S in the middle it is everywhere the same; with S near the circle it grows very great close to S.',
    'es-MX': 'Un cuerpo P recorre un círculo, atraído siempre hacia un punto S que no tiene que ser el medio. PV es la cuerda que pasa por S y VA el diámetro. Los trazos cortos alrededor del círculo muestran la fuerza en cada lugar, más largos donde es mayor. Es recíprocamente como el cuadrado de SP y el cubo de PV juntos. Con S en el medio es igual en todas partes; con S junto al círculo crece mucho cerca de S.',
  },
  plates: [
    ['off-the-middle', {}, 'The centre of force S away from the middle, with the chord PV and the diameter VA.', 'El centro de fuerza S fuera del medio, con la cuerda PV y el diámetro VA.'],
    ['in-the-circumference', { off: 100, place: 34 }, 'S in the circumference itself: the force is reciprocally as the fifth power of SP.', 'S en la circunferencia misma: la fuerza es recíprocamente como la quinta potencia de SP.'],
  ],
});
//== two-centres
const O = [170, 142];
const RAY = 114;
const S = [142, 178];
const R = [122, 96];
const FIGURE = GEO({
  about: 'One orbit with two centres of force, one at a time, and the ratio of the two forces in the same place.',
  size: [340, 274],
  title: { en: 'Two centres for one orbit', 'es-MX': 'Dos centros para una órbita' },
  sliders: [{ key: 'place', min: -20, max: 70, at: 24, en: 'Place of P', 'es-MX': 'Lugar de P' }],
  place(s) { const P = polar(O, s.place, RAY); const t = [-Math.sin(s.place * RAD), -Math.cos(s.place * RAD)]; const other = (c) => { const u = unit(sub(c, P)); return add(P, u, -2 * inner(sub(P, O), u)); }; return { S, R, P, T: other(R), V: other(S), G: cross(S, sub(P, R), P, t), t }; },
  put: { P: 'ne', S: 'nw', R: 'n', T: 'w', V: 'sw', G: 'se' },
  measure(p) { const sp = far(p.S, p.P); const rp = far(p.R, p.P); const sg = far(p.S, p.G); const arm = (c) => far(c, foot(c, p.P, p.t)) ** 2; return { ratio: (sp * rp * rp) / sg ** 3, direct: (arm(p.R) * far(p.P, p.T)) / (arm(p.S) * far(p.P, p.V)), sp: sp / 10, rp: rp / 10, sg: sg / 10 }; },
  claims: (p, s, n) => [['SP × RP² to SG³, as the forces found by themselves', n.ratio, n.direct]],
  draw: (p, s, l) => [circle(...O, RAY, { 'stroke-width': 1.6 }), seg(add(p.G, unit(sub(p.G, p.P)), 16), add(p.P, unit(sub(p.P, p.G)), 22)), l('PV PT'), l('SG', { ...DOTS, 'stroke-width': 1.6 }), l('PR', { 'stroke-width': 2.2 }), l('PS', { 'stroke-width': 2.2 }), spot(S, 4), spot(R, 4), spot(p.P, 4)],
  say: {
    en: (n) => `The force to S is to the force to R as SP × RP² to SG³: here, as ${num(n.ratio, 2)} to 1.`,
    'es-MX': (n) => `La fuerza hacia S es a la fuerza hacia R como SP × RP² a SG³: aquí, como ${num(n.ratio, 2)} a 1.`,
  },
  table: { en: ['Quantity', 'Measure'], 'es-MX': ['Cantidad', 'Medida'] },
  rows: (n, s, lang) => [['SP', num(n.sp, 1)], ['RP', num(n.rp, 1)], ['SG', num(n.sg, 1)], [{ en: 'Force to S, with the force to R as 1', 'es-MX': 'Fuerza hacia S, con la fuerza hacia R como 1' }[lang], num(n.ratio, 3)]],
  summary: {
    en: 'A circle that a body P may describe about the centre of force S or about the centre R, in the same time. SG is drawn from S parallel to RP and meets the tangent in G. The force to S is to the force to R as SP taken with the square of RP is to the cube of SG.',
    'es-MX': 'Un círculo que un cuerpo P puede recorrer alrededor del centro de fuerza S o alrededor del centro R, en el mismo tiempo. SG se traza desde S paralela a RP y encuentra la tangente en G. La fuerza hacia S es a la fuerza hacia R como SP tomada con el cuadrado de RP es al cubo de SG.',
  },
  plates: [['the-two', {}, 'The centres S and R, and SG parallel to RP, which meets the tangent in G.', 'Los centros S y R, y SG paralela a RP, que encuentra la tangente en G.']],
});
//== parallel-forces
const C = [178, 158];
const RAY = 136;
const FIGURE = GEO({
  about: 'A body in half a circle, drawn along parallel lines: the force by the cube of the ordinate.',
  size: [350, 206],
  title: { en: 'Force along parallel lines', 'es-MX': 'Fuerza en líneas paralelas' },
  sliders: [{ key: 'place', min: 104, max: 160, at: 124, en: 'Place of P', 'es-MX': 'Lugar de P', tell: (v) => `${180 - v}°` }],
  place(s) { const P = polar(C, s.place, RAY); const Q = polar(C, s.place + 12, RAY); const t = [-Math.sin(s.place * RAD), -Math.cos(s.place * RAD)]; const T = [P[0], Q[1]]; return { C, P, Q, A: [C[0] - RAY, C[1]], M: [P[0], C[1]], N: [Q[0], C[1]], T, R: cross(Q, [0, 1], P, t), Z: cross(Q, [1, 0], P, t), S: [P[0], C[1] + 38], S2: [Q[0], C[1] + 38], t }; },
  put: { C: 'se', P: 'n', A: [-12, -4], M: 'se', N: 'sw', Q: [11, 17], T: 'e', R: 'nw', Z: 'w', S: 'e', S2: 'w' },
  measure: (p) => { const pm = far(p.P, p.M); return { pm: pm / 10, times: (RAY / pm) ** 3 }; },
  claims: (p) => [['CP is to PM as PZ to ZT', RAY / far(p.P, p.M), far(p.P, p.Z) / far(p.Z, p.T)], ['PR² is QR by RN and QN', far(p.P, p.R) ** 2, far(p.Q, p.R) * (far(p.R, p.N) + far(p.Q, p.N))]],
  draw: (p, s, l) => [comb(curve((d) => polar(C, d, RAY), 20, 160, 56), () => [0, 1], (q) => (RAY / (C[1] - q[1])) ** 3, 46), trace(curve((d) => polar(C, d, RAY), 0, 180, 80), { 'stroke-width': 1.6 }), seg([C[0] - RAY, C[1]], [C[0] + RAY, C[1]]), l('PS QS2'), l('CP', THIN), seg(add(p.Z, p.t, 14), add(p.P, p.t, -28)), seg(p.Z, p.T, THIN), l('QT', { 'stroke-width': 2 }), l('QR', { 'stroke-width': 2.6 }), spot(p.P, 4)],
  say: {
    en: (n) => `PM is ${num(n.pm, 1)}, of 13.6 in the half-circle. The force in P is ${num(n.times, 2)} times the force at the top.`,
    'es-MX': (n) => `PM mide ${num(n.pm, 1)}, de 13.6 que tiene el semicírculo. La fuerza en P es ${num(n.times, 2)} veces la de lo más alto.`,
  },
  table: { en: ['Place of P', 'PM', 'Force, with the top as 1'], 'es-MX': ['Lugar de P', 'PM', 'Fuerza, con lo más alto como 1'] },
  rows: () => [90, 70, 50, 30, 20].map((d) => [`${d}°`, num((RAY * Math.sin(d * RAD)) / 10, 1), num(Math.sin(d * RAD) ** -3, 2)]),
  summary: {
    en: 'A body P moves in half a circle, drawn always downwards along parallel lines, as if to a centre S without end far. PM is its height above the diameter. The strokes show the force at each place: it is reciprocally as the cube of PM, and grows without bound where the curve comes down to the diameter.',
    'es-MX': 'Un cuerpo P se mueve en medio círculo, atraído siempre hacia abajo por líneas paralelas, como hacia un centro S infinitamente lejano. PM es su altura sobre el diámetro. Los trazos muestran la fuerza en cada lugar: es recíprocamente como el cubo de PM, y crece sin límite donde la curva baja al diámetro.',
  },
  plates: [['half-circle', {}, 'The half-circle, with the ordinates PM and QN produced towards the far centre S.', 'El medio círculo, con las ordenadas PM y QN prolongadas hacia el centro lejano S.']],
});
//== spiral
const S = [160, 158];
const FIRST = 142;
const FIGURE = GEO({
  about: 'A spiral that cuts every radius at one angle, and the force that keeps a body in it.',
  size: [340, 296],
  title: { en: 'The spiral', 'es-MX': 'La espiral' },
  sliders: [
    { key: 'turn', min: 0, max: 540, step: 5, at: 0, en: 'Turned about S', 'es-MX': 'Giro alrededor de S', tell: (v) => `${v}°` },
    { key: 'angle', min: 70, max: 88, at: 80, en: 'Angle with the radius', 'es-MX': 'Ángulo con el radio', tell: (v) => `${v}°` },
  ],
  place(s) {
    const r = (d) => FIRST * Math.exp(-d * RAD / Math.tan(s.angle * RAD)); const on = (d) => polar(S, d, r(d)); const P = on(s.turn); const Q = on(s.turn + 22);
    const t = sub(polar(P, s.turn + 180 - s.angle, 1), P); const R = cross(Q, sub(P, S), P, t);
    return { S, P, Q, R, T: foot(Q, S, sub(P, S)), Y: foot(S, P, t), on, t, r };
  },
  put: (p, s) => ({ S: [-9, -3], P: polar([0, 6], s.turn, 14), ...(far(p.S, p.P) > 44 ? { R: polar([0, 6], s.turn + 10, 13), Q: polar([0, 6], s.turn + 200, 13), T: polar([0, 6], s.turn - 90, 13), Y: polar([0, 6], s.turn + 90 - s.angle + 90, 12) } : {}) }),
  measure: (p) => { const k = far(S, p.P) / FIRST; return { k, force: k ** -3, shape: far(p.Q, p.T) / far(p.Q, p.R) }; },
  claims: (p, s) => [['QT is as SP', far(p.Q, p.T) / far(S, p.P), Math.sin(22 * RAD) * Math.exp(-22 * RAD / Math.tan(s.angle * RAD))]],
  draw: (p, s, l) => [trace(curve(p.on, -20, 1080, 420).filter((q) => far(q, S) > 17), { 'stroke-width': 1.5 }), l('SP'), l('SQ', DOTS), seg(add(p.P, p.t, -22), add(p.Y, p.t, 14)), l('SY', DOTS), poly([S, p.P, ...curve(p.on, s.turn, s.turn + 22, 14)], WASH), l('QT', { 'stroke-width': 2 }), l('QR', { 'stroke-width': 2.4 }), spot(S, 3), spot(p.P, 4)],
  say: {
    en: (n) => `SP is ${num(n.k, 3)} of what it was. The force is as the cube of that inversely: ${Math.abs(n.force - 1) < 0.005 ? 'the same' : `${num(n.force, n.force < 100 ? 2 : 0)} times as great`}.`,
    'es-MX': (n) => `SP es ${num(n.k, 3)} de lo que era. La fuerza es como su cubo al revés: ${Math.abs(n.force - 1) < 0.005 ? 'la misma' : `${num(n.force, n.force < 100 ? 2 : 0)} veces la primera`}.`,
  },
  table: { en: ['Distance SP', 'Force'], 'es-MX': ['Distancia SP', 'Fuerza'] },
  rows: () => [[1, 1], ['1/2', 8], ['1/4', 64], ['1/10', 1000]],
  summary: {
    en: 'A spiral that cuts all its radii at the same angle and winds in upon S without end. P is the body, Q its next place, PR the tangent. As the body goes in, the small figure SPRQT keeps its shape and only shrinks. From this it follows that the force is reciprocally as the cube of the distance SP.',
    'es-MX': 'Una espiral que corta a todos sus radios con el mismo ángulo y se enrolla sin fin sobre S. P es el cuerpo, Q su lugar siguiente, PR la tangente. Conforme entra el cuerpo, la figura pequeña SPRQT conserva su forma y sólo se encoge. De ahí se sigue que la fuerza es recíprocamente como el cubo de la distancia SP.',
  },
  plates: [
    ['first-place', {}, 'The spiral, with the body in P and the small figure SPRQT.', 'La espiral, con el cuerpo en P y la figura pequeña SPRQT.'],
    ['farther-in', { turn: 215 }, 'Farther in: the same figure, smaller.', 'Más adentro: la misma figura, más pequeña.'],
  ],
});
//== ellipse-and-its-centre
const C = [172, 154];
const [AX, BX] = [142, 118];
const on = (d) => [C[0] + AX * Math.cos(d * RAD), C[1] - BX * Math.sin(d * RAD)];
const FIGURE = GEO({
  about: 'A body in an ellipse, drawn to its middle: the force is as the distance.',
  size: [344, 306],
  title: { en: 'The ellipse, and force to its centre', 'es-MX': 'La elipse, y la fuerza hacia su centro' },
  sliders: [
    { key: 'place', min: 15, max: 165, at: 50, en: 'Place of P', 'es-MX': 'Lugar de P' },
    { key: 'arc', min: 3, max: 30, at: 28, en: 'Arc PQ', 'es-MX': 'Arco PQ' },
  ],
  place(s) {
    const P = on(s.place); const Q = on(s.place + s.arc); const D = on(s.place + 90); const K = on(s.place - 90); const t = sub(D, C); const u1 = sub(P, C);
    const v = cross(Q, t, C, u1); const T = foot(Q, C, u1); const u = add(T, sub(T, v)); const G = on(s.place + 180);
    const V = add(u, unit(sub(G, P)), (far(v, G) * inner(t, t)) / inner(u1, u1));
    return { C, P, Q, D, K, G, v, T, u, V, R: add(P, sub(Q, v)), F: foot(P, C, t), A: on(0), B: on(90), t };
  },
  put: { P: 'ne', C: [-13, 4], A: 'e', B: 'n', D: 'nw', K: 'se', G: 'sw', Q: 'n', R: 'ne', F: 's', v: [13, 2], T: [10, 18], u: [-12, 4], V: [13, 9] },
  measure(p, s) { const pc = far(p.P, C); const now = (far(p.Q, p.T) * pc) ** 2 / far(p.Q, p.R); return { pc: pc / 10, part: pc / AX, solid: (100 * now * pc) / (2 * (AX * BX) ** 2) }; },
  claims: (p, s) => [['Lemma XII: CD × PF is BC × CA', far(C, p.D) * far(p.P, p.F), AX * BX], ['PvG is to Qv² as PC² to CD²', (far(p.P, p.v) * far(p.v, p.G)) / far(p.Q, p.v) ** 2, (far(p.P, C) / far(C, p.D)) ** 2], ['the square of the chord PQ is VPv', far(p.P, p.Q) ** 2, far(p.V, p.P) * far(p.P, p.v)]],
  draw: (p, s, l) => [comb(curve(on, 0, 355, 71), C, (q) => far(q, C), 24), trace(curve(on, 0, 360, 120), { 'stroke-width': 1.7 }), seg(on(180), on(0), THIN), seg(on(90), on(270), THIN), l('PG DK'), l('PF', DOTS), seg(add(p.P, unit(p.t), -30), add(p.R, unit(p.t), 26)), l('Qv', THIN), l('QT', { 'stroke-width': 2 }), l('QR', { 'stroke-width': 2.6 }), seg(p.G, p.V, DOTS), spot(p.V, 2.4), spot(p.P, 4), spot(C, 3)],
  say: {
    en: (n) => `PC is ${num(n.pc, 1)}, and the force in P is ${num(n.part, 2)} of the force in A, where the distance is ${num(AX / 10, 1)}.`,
    'es-MX': (n) => `PC mide ${num(n.pc, 1)}, y la fuerza en P es ${num(n.part, 2)} de la fuerza en A, donde la distancia es ${num(AX / 10, 1)}.`,
  },
  table: { en: ['Quantity', 'Measure'], 'es-MX': ['Cantidad', 'Medida'] },
  rows: (n, s, lang) => [['PC', num(n.pc, 2)], [{ en: 'Force in P, with A as 1', 'es-MX': 'Fuerza en P, con A como 1' }[lang], num(n.part, 3)], [{ en: 'QT² × PC² ÷ QR, with its last value as 100', 'es-MX': 'QT² × PC² ÷ QR, con su último valor como 100' }[lang], num(n.solid, 1)]],
  summary: {
    en: 'An ellipse with its half-axes CA and CB, the body in P, its next place Q, the diameter PCG and the diameter DCK that is parallel to the tangent. The strokes round the ellipse show the force to the centre C, which is as the distance from C. All bodies drawn in this way go round in the same time, however great their ellipses.',
    'es-MX': 'Una elipse con sus semiejes CA y CB, el cuerpo en P, su lugar siguiente Q, el diámetro PCG y el diámetro DCK, paralelo a la tangente. Los trazos alrededor de la elipse muestran la fuerza hacia el centro C, que es como la distancia a C. Todos los cuerpos atraídos así dan la vuelta en el mismo tiempo, por grandes que sean sus elipses.',
  },
  plates: [
    ['the-ellipse', {}, 'The ellipse with the diameters PG and DK, the lines QR, Qv and QT, and the points u and V.', 'La elipse con los diámetros PG y DK, las líneas QR, Qv y QT, y los puntos u y V.'],
    ['at-the-short-axis', { place: 90, arc: 12 }, 'P at the end of the shorter axis, where the force is least.', 'P en el extremo del eje menor, donde la fuerza es la menor.'],
  ],
});
