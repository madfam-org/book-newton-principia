//== ellipse-and-its-focus
const C = [174, 156];
const [AX, BX] = [142, 116];
const HALF = Math.sqrt(AX * AX - BX * BX);
const LATUS = (2 * BX * BX) / AX;
const on = (d) => [C[0] + AX * Math.cos(d * RAD), C[1] - BX * Math.sin(d * RAD)];
const FIGURE = GEO({
  about: 'A body in an ellipse, drawn to the focus: the force is reciprocally as the square of the distance.',
  size: [346, 308],
  title: { en: 'The ellipse, and force to its focus', 'es-MX': 'La elipse, y la fuerza hacia su foco' },
  sliders: [
    { key: 'place', min: 15, max: 165, at: 42, en: 'Place of P', 'es-MX': 'Lugar de P' },
    { key: 'arc', min: 2, max: 30, at: 26, en: 'Arc PQ', 'es-MX': 'Arco PQ' },
  ],
  place(s) {
    const S = [C[0] - HALF, C[1]]; const H = [C[0] + HALF, C[1]];
    const P = on(s.place); const Q = on(s.place + s.arc); const D = on(s.place + 90); const K = on(s.place - 90); const t = sub(D, C);
    const v = cross(Q, t, C, sub(P, C)); const x = cross(Q, t, S, sub(P, S));
    return { S, H, C, P, Q, D, K, G: on(s.place + 180), v, x, R: add(P, sub(Q, x)), T: foot(Q, S, sub(P, S)), E: cross(C, t, S, sub(P, S)), I: cross(H, t, S, sub(P, S)), F: foot(P, C, t), A: on(0), B: on(90), Z: add(P, unit(t), -44), t };
  },
  put: { S: 's', P: [9, -7], C: [-4, 20], A: 'e', H: 's', E: 'nw', I: 'nw', D: 'nw', K: 'se', G: 'sw', B: 'n', Q: [-6, -8], R: 'ne', F: 's', x: [-10, 0], v: [11, 14], T: [2, 20], Z: 'e' },
  measure(p) { const sp = far(p.S, p.P); return { sp: sp / 10, force: ((AX - HALF) / sp) ** 2, part: far(p.Q, p.T) ** 2 / (LATUS * far(p.Q, p.R)), ep: far(p.E, p.P) / 10, ph: far(p.P, p.H) / 10 }; },
  claims: (p, s, n) => [['EP is equal to AC', far(p.E, p.P), AX], ['PS and PH are the whole axis', far(p.P, p.S) + far(p.P, p.H), 2 * AX], ['ES is equal to EI', far(p.E, p.S), far(p.E, p.I)], ...(s.arc === 2 ? [['QT² comes to L × QR', n.part, 1, 0.05]] : [])],
  draw: (p, s, l) => [comb(curve(on, 0, 355, 71), p.S, (q) => far(q, p.S) ** -2, 34), trace(curve(on, 0, 360, 120), { 'stroke-width': 1.7 }), seg(on(180), on(0), THIN), seg(on(90), on(270), THIN), l('PG DK', THIN), l('SP', { 'stroke-width': 1.8 }), l('PH'), l('HI PF', DOTS), seg(p.Z, add(p.R, unit(p.t), 24)), l('Qv', THIN), l('QT', { 'stroke-width': 2 }), l('QR', { 'stroke-width': 2.6 }), l('EP', BOLD), spot(p.S, 4), spot(p.P, 4), spot(p.H, 2.4)],
  say: {
    en: (n) => `SP is ${num(n.sp, 1)}, and the force in P is ${num(n.force, 2)} of the greatest. EP stays ${num(n.ep, 1)}. QT² is ${num(n.part, 2)} of L × QR.`,
    'es-MX': (n) => `SP mide ${num(n.sp, 1)}, y la fuerza en P es ${num(n.force, 2)} de la mayor. EP sigue en ${num(n.ep, 1)}. QT² es ${num(n.part, 2)} de L × QR.`,
  },
  table: { en: ['Place of P', 'SP', 'Force, with the greatest as 1'], 'es-MX': ['Lugar de P', 'SP', 'Fuerza, con la mayor como 1'] },
  rows(n, s) { return [15, 60, 90, 120, 165].map((d) => { const v = this.measure(this.place({ ...s, place: d }), s); return [`${d}°`, num(v.sp, 1), num(v.force, 3)]; }); },
  summary: {
    en: 'An ellipse with its foci S and H and its centre C. The body is in P and its next place is Q. SP cuts in E the diameter DK, which is parallel to the tangent: EP is always half of the greater axis. The strokes round the ellipse show the force to the focus S, which is reciprocally as the square of the distance: great near S, small on the far side. When Q comes to P, the square of QT is equal to L, the latus rectum, taken as many times as QR.',
    'es-MX': 'Una elipse con sus focos S y H y su centro C. El cuerpo está en P y su lugar siguiente es Q. SP corta en E el diámetro DK, paralelo a la tangente: EP es siempre la mitad del eje mayor. Los trazos alrededor de la elipse muestran la fuerza hacia el foco S, que es recíprocamente como el cuadrado de la distancia: grande cerca de S, pequeña del lado lejano. Cuando Q llega a P, el cuadrado de QT es igual a L, el lado recto, tomado tantas veces como QR.',
  },
  plates: [
    ['the-ellipse', {}, 'The ellipse with its foci S and H; EP is equal to the half-axis AC.', 'La elipse con sus focos S y H; EP es igual al semieje AC.'],
    ['near-the-focus', { place: 138, arc: 30 }, 'P near the focus S, where the force is great. EP is still equal to AC.', 'P cerca del foco S, donde la fuerza es grande. EP sigue siendo igual a AC.'],
  ],
});
//== hyperbola-and-its-focus
const C = [152, 246];
const [AX, BX] = [52, 56];
const HALF = Math.sqrt(AX * AX + BX * BX);
const LATUS = (2 * BX * BX) / AX;
const on = (t) => [C[0] + AX * Math.cosh(t), C[1] - BX * Math.sinh(t)];
const FIGURE = GEO({
  about: 'A body in an hyperbola, drawn to the focus within it.',
  size: [330, 352],
  title: { en: 'The hyperbola, and force to its focus', 'es-MX': 'La hipérbola, y la fuerza hacia su foco' },
  sliders: [
    { key: 'place', min: 55, max: 115, at: 92, en: 'Place of P', 'es-MX': 'Lugar de P' },
    { key: 'arc', min: 4, max: 50, at: 44, en: 'Arc PQ', 'es-MX': 'Arco PQ' },
  ],
  place(s) {
    const [u, w] = [s.place / 100, (s.place - s.arc) / 100]; const S = [C[0] + HALF, C[1]]; const H = [C[0] - HALF, C[1]]; const P = on(u); const Q = on(w);
    const t = [AX * Math.sinh(u), -BX * Math.cosh(u)]; const D = add(C, t); const v = cross(Q, t, C, sub(P, C)); const x = cross(Q, t, S, sub(P, S));
    return { S, H, C, P, Q, D, K: add(C, t, -1), G: add(C, sub(P, C), -1), v, x, R: add(P, sub(Q, x)), T: foot(Q, S, sub(P, S)), E: cross(C, t, S, sub(P, S)), I: cross(H, t, S, sub(P, S)), F: foot(P, C, t), A: on(0), B: [C[0], C[1] - BX], Z: add(P, unit(t), 58), t };
  },
  put: { S: 's', H: 's', C: [10, 17], A: 'sw', P: [-9, -5], E: 'e', I: 'ne', D: 'nw', B: 'nw', G: 'sw', K: 'sw', F: 'nw', Q: [-8, 16], R: [-12, -1], T: 'e', v: [12, 2], x: [11, 14], Z: 'e' },
  measure(p) { const sp = far(p.S, p.P); return { sp: sp / 10, force: ((HALF - AX) / sp) ** 2, part: far(p.Q, p.T) ** 2 / (LATUS * far(p.Q, p.R)), ep: far(p.E, p.P) / 10 }; },
  claims: (p) => [['EP is equal to AC', far(p.E, p.P), AX], ['PH less PS is the whole axis', far(p.P, p.H) - far(p.P, p.S), 2 * AX], ['ES is equal to EI', far(p.E, p.S), far(p.E, p.I)]],
  draw: (p, s, l) => [comb(curve((k) => on(k / 100), -98, 126, 14), p.S, (q) => far(q, p.S) ** -2, 20), trace(curve((k) => on(k / 100), -100, 130, 70), { 'stroke-width': 1.7 }), trace(curve((k) => add(C, sub(on(k / 100), C), -1), -100, 100, 60), { 'stroke-width': 1 }), seg([18, C[1]], [312, C[1]], THIN), seg([C[0], C[1] - BX], [C[0], C[1] + BX], THIN), l('KE', THIN), seg(p.G, add(p.v, unit(sub(p.P, C)), 14), THIN), l('SP', { 'stroke-width': 1.8 }), l('PI PH IH PF', DOTS), l('EP', BOLD), seg(add(p.R, unit(p.t), -14), p.Z), l('Qv', THIN), l('QT', { 'stroke-width': 2 }), l('QR', { 'stroke-width': 2.6 }), spot(p.S, 4), spot(p.P, 4), spot(p.H, 2.4)],
  say: {
    en: (n) => `SP is ${num(n.sp, 1)}, and the force in P is ${num(n.force, 2)} of the greatest. EP stays ${num(n.ep, 1)}. QT² is ${num(n.part, 2)} of L × QR.`,
    'es-MX': (n) => `SP mide ${num(n.sp, 1)}, y la fuerza en P es ${num(n.force, 2)} de la mayor. EP sigue en ${num(n.ep, 1)}. QT² es ${num(n.part, 2)} de L × QR.`,
  },
  table: { en: ['SP', 'Force, with the greatest as 1'], 'es-MX': ['SP', 'Fuerza, con la mayor como 1'] },
  rows(n, s) { return [55, 70, 85, 100, 115].map((k) => { const v = this.measure(this.place({ ...s, place: k }), s); return [num(v.sp, 1), num(v.force, 3)]; }); },
  summary: {
    en: 'An hyperbola with its foci S and H and its centre C, the body in P on the branch about S, and its next place Q. DK is parallel to the tangent, and meets SP, produced, in E: EP is always equal to the half-axis AC. The strokes show the force to the focus S, reciprocally as the square of the distance.',
    'es-MX': 'Una hipérbola con sus focos S y H y su centro C, el cuerpo en P sobre la rama que rodea a S, y su lugar siguiente Q. DK es paralela a la tangente y encuentra a SP, prolongada, en E: EP es siempre igual al semieje AC. Los trazos muestran la fuerza hacia el foco S, recíprocamente como el cuadrado de la distancia.',
  },
  plates: [['the-hyperbola', {}, 'The hyperbola with its foci S and H; EP is equal to the half-axis AC.', 'La hipérbola con sus focos S y H; EP es igual al semieje AC.']],
});
//== tangent-of-the-parabola
const A = [138, 176];
const SA = 48;
const FIGURE = GEO({
  about: 'The perpendicular from the focus of a parabola to its tangent, between two other lengths.',
  size: [330, 208],
  title: { en: 'The parabola and its tangent', 'es-MX': 'La parábola y su tangente' },
  sliders: [{ key: 'place', min: 40, max: 150, at: 138, en: 'Place of P', 'es-MX': 'Lugar de P' }],
  place(s) { const t = s.place / 100; const S = [A[0] + SA, A[1]]; const P = [A[0] + SA * t * t, A[1] - 2 * SA * t]; const M = [A[0] - SA * t * t, A[1]]; return { A, S, P, M, O: [P[0], A[1]], N: foot(S, M, sub(P, M)) }; },
  put: { A: 's', S: 's', P: 'nw', M: 's', O: 's', N: 'nw' },
  measure: (p) => ({ ps: far(p.P, p.S) / 10, sn: far(p.S, p.N) / 10, sa: SA / 10 }),
  claims: (p, s, n) => [['the square of SN is PS by SA', n.sn ** 2, n.ps * n.sa], ['MS is equal to SP', far(p.M, p.S), far(p.S, p.P)], ['MA is equal to AO', far(p.M, A), far(A, p.O)], ['N is above the vertex', p.N[0], A[0]]],
  draw: (p, s, l) => [seg([14, A[1]], [318, A[1]]), trace(curve((t) => [A[0] + SA * t * t, A[1] - 2 * SA * t], 0, 1.62), { 'stroke-width': 1.7 }), seg(p.M, add(p.P, unit(sub(p.P, p.M)), 26)), l('PO AN', DOTS), l('PS SN SA', BOLD), spot(p.S, 3.4), spot(p.P, 3.4)],
  say: {
    en: (n) => `PS is ${num(n.ps, 2)}, SN is ${num(n.sn, 2)} and SA is ${num(n.sa, 1)}: PS is to SN, and SN to SA, as ${num(n.ps / n.sn, 2)} to 1.`,
    'es-MX': (n) => `PS mide ${num(n.ps, 2)}, SN ${num(n.sn, 2)} y SA ${num(n.sa, 1)}: PS es a SN, y SN a SA, como ${num(n.ps / n.sn, 2)} a 1.`,
  },
  table: { en: ['Line', 'Length', 'Square'], 'es-MX': ['Línea', 'Largo', 'Cuadrado'] },
  rows: (n) => [['PS', num(n.ps, 2), num(n.ps ** 2, 1)], ['SN', num(n.sn, 2), num(n.sn ** 2, 1)], ['SA', num(n.sa, 2), num(n.sa ** 2, 1)]],
  summary: {
    en: 'A parabola with its vertex A and its focus S. The tangent in P meets the axis in M, and SN is the perpendicular let fall on it from the focus. N is always on the line that touches the parabola in A. PS is to SN as SN is to SA.',
    'es-MX': 'Una parábola con su vértice A y su foco S. La tangente en P encuentra el eje en M, y SN es la perpendicular bajada a ella desde el foco. N está siempre en la recta que toca a la parábola en A. PS es a SN como SN es a SA.',
  },
  plates: [['mean', {}, 'The perpendicular SN, a mean between PS and SA.', 'La perpendicular SN, media proporcional entre PS y SA.']],
});
//== parabola-and-its-focus
const A = [128, 214];
const SA = 52;
const on = (k) => [A[0] + SA * (k / 100) ** 2, A[1] - (2 * SA * k) / 100];
const FIGURE = GEO({
  about: 'A body in a parabola, drawn to its focus.',
  size: [330, 246],
  title: { en: 'The parabola, and force to its focus', 'es-MX': 'La parábola, y la fuerza hacia su foco' },
  sliders: [
    { key: 'place', min: 70, max: 160, at: 146, en: 'Place of P', 'es-MX': 'Lugar de P' },
    { key: 'arc', min: 4, max: 60, at: 52, en: 'Arc PQ', 'es-MX': 'Arco PQ' },
  ],
  place(s) { const S = [A[0] + SA, A[1]]; const P = on(s.place); const Q = on(s.place - s.arc); const t = unit([2 * SA * (s.place / 100), -2 * SA]); const M = [A[0] - (P[0] - A[0]), A[1]]; const x = cross(Q, t, S, sub(P, S)); return { A, S, P, Q, M, G: [P[0] + 74, P[1]], v: cross(Q, t, P, [1, 0]), x, R: add(P, sub(Q, x)), T: foot(Q, S, sub(P, S)), N: foot(S, M, t), t }; },
  put: { A: 's', S: 's', P: 'nw', M: 's', G: 'ne', Q: [2, 19], R: 'nw', T: 'e', v: [6, -8], x: [12, 15], N: 'nw' },
  measure(p) { const sp = far(p.S, p.P); return { sp: sp / 10, force: (SA / sp) ** 2, part: far(p.Q, p.T) ** 2 / (4 * SA * far(p.Q, p.R)) }; },
  claims: (p) => [['Px is equal to Pv', far(p.P, p.x), far(p.P, p.v)], ['Qv² is 4PS by Pv', far(p.Q, p.v) ** 2, 4 * far(p.P, p.S) * far(p.P, p.v)]],
  draw: (p, s, l) => [comb(curve(on, 6, 168, 15), p.S, (q) => far(q, p.S) ** -2, 26), seg([10, A[1]], [318, A[1]]), trace(curve(on, 0, 172), { 'stroke-width': 1.7 }), seg(p.M, add(p.P, p.t, 30)), l('PG', THIN), l('SP', { 'stroke-width': 1.8 }), l('SN', DOTS), l('Qv', THIN), l('QT', { 'stroke-width': 2 }), l('QR', { 'stroke-width': 2.6 }), spot(p.S, 4), spot(p.P, 4)],
  say: {
    en: (n) => `SP is ${num(n.sp, 1)}, and the force in P is ${num(n.force, 2)} of that at the vertex A. QT² is ${num(n.part, 2)} of 4SA × QR.`,
    'es-MX': (n) => `SP mide ${num(n.sp, 1)}, y la fuerza en P es ${num(n.force, 2)} de la del vértice A. QT² es ${num(n.part, 2)} de 4SA × QR.`,
  },
  table: { en: ['SP', 'Force, with that at the vertex as 1'], 'es-MX': ['SP', 'Fuerza, con la del vértice como 1'] },
  rows: () => [1, 1.5, 2, 3, 4].map((k) => [num((SA * k) / 10, 1), num(k ** -2, 3)]),
  summary: {
    en: 'A parabola with its vertex A and its focus S, the body in P and its next place Q. PG is the diameter through P. The strokes show the force to the focus, reciprocally as the square of the distance. When Q comes to P, the square of QT is equal to four times SA taken as many times as QR.',
    'es-MX': 'Una parábola con su vértice A y su foco S, el cuerpo en P y su lugar siguiente Q. PG es el diámetro que pasa por P. Los trazos muestran la fuerza hacia el foco, recíprocamente como el cuadrado de la distancia. Cuando Q llega a P, el cuadrado de QT es igual a cuatro veces SA tomada tantas veces como QR.',
  },
  plates: [['the-parabola', {}, 'The parabola with its focus S, the diameter PG, and the lines QR, QT and Qv.', 'La parábola con su foco S, el diámetro PG, y las líneas QR, QT y Qv.']],
});
//== areas-of-several-bodies
const S = [208, 146];
const AXIS = 100;
/** An orbit about S with its near end to the right, by its half-axis and its latus rectum. */
function orbit(a, latus) { const e = Math.sqrt(Math.max(0, 1 - latus / (2 * a))); const r = (f) => latus / 2 / (1 + e * Math.cos(f * RAD)); return { e, r, at: (f) => polar(S, f, r(f)) }; }
/** The angle to which a body comes that describes `much` area from the angle `from`. */
function sweep(o, from, much) { let f = from; let sum = 0; const d = 0.05; while (sum < much && f < from + 359) { sum += (o.r(f + d / 2) ** 2 * d * RAD) / 2; f += d; } return f; }
const FIRST = 150;
const FIGURE = GEO({
  about: 'Two bodies about one centre: the areas they describe in the same time, by the latera recta of their orbits.',
  size: [340, 288],
  title: { en: 'Two orbits, one time', 'es-MX': 'Dos órbitas, un mismo tiempo' },
  sliders: [
    { key: 'latus', min: 20, max: 150, at: 50, en: 'Latus rectum of the second', 'es-MX': 'Lado recto de la segunda', tell: (v) => `${v / 100}` },
    { key: 'place', min: 0, max: 180, at: 40, en: 'Place of P', 'es-MX': 'Lugar de P', tell: (v) => `${v}°` },
  ],
  place(s) {
    const one = orbit(82, FIRST); const two = orbit(AXIS, (FIRST * s.latus) / 100); const each = 1300;
    const f1 = sweep(one, 230, each); const f2 = sweep(two, s.place, each * Math.sqrt(s.latus / 100));
    return { S, P: two.at(s.place), Q: two.at(f2), one, two, f1, f2, p1: one.at(230), q1: one.at(f1) };
  },
  put: (p, s) => ({ S: [-4, 20], P: polar([0, 6], s.place, 14), Q: polar([0, 6], p.f2, 14) }),
  measure: (p, s) => ({ latus: s.latus / 100, area: Math.sqrt(s.latus / 100), sp: far(S, p.P) / 10 }),
  draw(p, s) {
    const wedge = (o, a, b) => poly([S, ...curve(o.at, a, b, 30)], { fill: 'currentColor', 'fill-opacity': 0.18, 'stroke-width': 0.8 });
    return [trace(curve(p.one.at, 0, 360, 120), THIN), trace(curve(p.two.at, 0, 360, 140), { 'stroke-width': 1.7 }), wedge(p.one, 230, p.f1), wedge(p.two, s.place, p.f2), seg(p.one.at(90), p.one.at(270), DOTS), seg(p.two.at(90), p.two.at(270), DOTS), spot(S, 4), spot(p.P, 4), spot(p.p1, 3)];
  },
  say: {
    en: (n) => `The second latus rectum is ${num(n.latus, 2)} of the first. In the same time the second area is ${num(n.area, 2)} of the first, the square root of that.`,
    'es-MX': (n) => `El segundo lado recto es ${num(n.latus, 2)} del primero. En el mismo tiempo la segunda área es ${num(n.area, 2)} de la primera, su raíz cuadrada.`,
  },
  table: { en: ['Latus rectum', 'Area in the same time'], 'es-MX': ['Lado recto', 'Área en el mismo tiempo'] },
  rows: () => [0.25, 0.5, 1, 1.5].map((v) => [v, num(Math.sqrt(v), 3)]),
  summary: {
    en: 'Two orbits about the same centre of force S. The dotted lines through S are their latera recta. The shaded parts are the areas that the two bodies describe in the same time. They are as the square roots of the latera recta, wherever in its orbit each body is.',
    'es-MX': 'Dos órbitas alrededor del mismo centro de fuerza S. Las líneas punteadas por S son sus lados rectos. Las partes sombreadas son las áreas que los dos cuerpos recorren en el mismo tiempo. Son como las raíces cuadradas de los lados rectos, en cualquier lugar de su órbita en que esté cada cuerpo.',
  },
  plates: [['half-the-latus', {}, 'Two orbits about S, and the area that each body describes in the same time.', 'Dos órbitas alrededor de S, y el área que cada cuerpo recorre en el mismo tiempo.']],
});
//== one-axis-one-time
const S = [196, 156];
const BIG = 104;
/** The place of a body in an ellipse of half-axis `a` when the part `m` of its time has passed since it was nearest to S. */
function kepler(a, e, m) { const M = (m % 1) * 2 * Math.PI; let E = M; for (let i = 0; i < 30; i += 1) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return [S[0] + a * (Math.cos(E) - e), S[1] - a * Math.sqrt(1 - e * e) * Math.sin(E)]; }
const ring = (a, e) => curve((d) => [S[0] + a * (Math.cos(d * RAD) - e), S[1] - a * Math.sqrt(1 - e * e) * Math.sin(d * RAD)], 0, 360, 120);
const FIGURE = GEO({
  about: 'Orbits with one greater axis take one time, however long and narrow they are.',
  size: [350, 290],
  title: { en: 'One axis, one time', 'es-MX': 'Un eje, un tiempo' },
  sliders: [
    { key: 'time', min: 0, max: 100, at: 30, en: 'Time', 'es-MX': 'Tiempo', tell: (v) => `${v / 100}` },
    { key: 'narrow', min: 0, max: 85, at: 60, en: 'Distance of the foci', 'es-MX': 'Distancia de los focos', tell: (v) => `${v / 100}` },
  ],
  glideMs: 1500,
  place(s) { const m = s.time / 100; const e = s.narrow / 100; return { S, a: kepler(BIG, e, m), b: kepler(BIG, 0, m), c: kepler(BIG / 2, 0, m * 2 ** 1.5) }; },
  put: { S: 's' },
  measure: (p, s) => ({ t: s.time / 100, inner: (s.time / 100) * 2 ** 1.5 }),
  draw: (p, s) => [trace(ring(BIG, 0), { 'stroke-width': 1 }), trace(ring(BIG, s.narrow / 100), { 'stroke-width': 2.2 }), trace(ring(BIG / 2, 0), DOTS), seg([S[0] - BIG * (1 + s.narrow / 100), S[1]], [S[0] + BIG * (1 - s.narrow / 100), S[1]], THIN), seg(S, p.a, THIN), seg(S, p.b, THIN), spot(S, 4), spot(p.a, 5.4), circle(...p.b, 5, { fill: '#fafbfc', 'stroke-width': 1.6 }), spot(p.c, 3.4)],
  say: {
    en: (n) => (n.t === 0 ? 'The three bodies set out together.' : `The ellipse and the circle on the same axis have both done ${n.t === 1 ? 'one whole turn' : `${num(n.t, 2)} of a turn`}; the circle of half the axis, ${num(n.inner, 2)}.`),
    'es-MX': (n) => (n.t === 0 ? 'Los tres cuerpos salen juntos.' : `La elipse y el círculo del mismo eje llevan ${n.t === 1 ? 'una vuelta entera' : `${num(n.t, 2)} de vuelta`}; el círculo de la mitad del eje, ${num(n.inner, 2)}.`),
  },
  table: { en: ['Orbit', 'Greater axis', 'Time of a turn'], 'es-MX': ['Órbita', 'Eje mayor', 'Tiempo de una vuelta'] },
  rows: (n, s, lang) => (lang === 'en' ? [['The ellipse', 1, 1], ['The circle on the same axis', 1, 1], ['The circle of half the axis', 0.5, num(0.5 ** 1.5, 3)]] : [['La elipse', 1, 1], ['El círculo del mismo eje', 1, 1], ['El círculo de la mitad del eje', 0.5, num(0.5 ** 1.5, 3)]]),
  summary: {
    en: 'An ellipse and a circle about the same centre S, whose greater axes are equal, and a dotted circle of half that axis. The three bodies start together. The first two come round at the same moment, whatever the shape of the ellipse; the third takes less time, in the ratio of the square root of the cube of the axis.',
    'es-MX': 'Una elipse y un círculo alrededor del mismo centro S, cuyos ejes mayores son iguales, y un círculo punteado de la mitad de ese eje. Los tres cuerpos salen a la vez. Los dos primeros completan la vuelta en el mismo momento, sea cual sea la forma de la elipse; el tercero tarda menos, en la razón de la raíz cuadrada del cubo del eje.',
  },
  plates: [['three-tenths', {}, 'An ellipse and a circle with equal greater axes: their bodies come round together.', 'Una elipse y un círculo de ejes mayores iguales: sus cuerpos completan la vuelta juntos.']],
});
//== speed-and-perpendicular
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
//== orbit-from-a-throw
const S = [126, 138];
const P = [88, 75.6];
const FIGURE = GEO({
  about: 'A body let go from a place with a speed and a direction, and the conic section it describes.',
  size: [350, 300],
  title: { en: 'The orbit of a body let go', 'es-MX': 'La órbita de un cuerpo que se suelta' },
  sliders: [
    { key: 'speed', min: 50, max: 170, at: 122, en: 'Speed', 'es-MX': 'Velocidad', tell: (v) => `${v} %` },
    { key: 'way', min: 40, max: 140, at: 76, en: 'Angle RPS', 'es-MX': 'Ángulo RPS', tell: (v) => `${v}°` },
  ],
  place(s) {
    const sp = far(S, P); const down = Math.atan2(-(S[1] - P[1]), S[0] - P[0]) / RAD; const dir = sub(polar(P, down - s.way, 1), P);
    // The unit of speed is that of a circle at the distance SP, so that the strength of the centre is SP itself.
    const v = s.speed / 100; const r = sub(P, S); const vel = [dir[0] * v, dir[1] * v];
    const rv = inner(r, vel); const ev = [((v * v - 1) * r[0] - rv * vel[0]) / sp, ((v * v - 1) * r[1] - rv * vel[1]) / sp]; const e = Math.hypot(...ev);
    const h = outer(r, vel); const L = (2 * h * h) / sp; const open = Math.abs(v * v - 2) < 0.012 ? 0 : 2 - v * v; const a = open === 0 ? Infinity : sp / open; const near = e < 1e-6 ? 0 : Math.atan2(-ev[1], ev[0]) / RAD;
    const at_ = (f) => polar(S, near + f, L / 2 / (1 + e * Math.cos(f * RAD))); const most = e >= 0.999 ? Math.acos(-1 / Math.max(e, 1)) / RAD - 3 : 180;
    const p = { S, P, R: add(P, dir, 12 + 30 * v), dir, e, L, a, most, on: at_, D: at_(0), sp };
    if (Number.isFinite(a) && e > 0.03) { p.H = add(S, ev, -2 * a); p.C = mix(S, p.H, 0.5); if (a > 0) p.K = foot(S, P, sub(p.H, P)); if (a > 0) p.B = add(p.C, unit([ev[1], -ev[0]]), (e < 1e-6 ? 1 : -1) * a * Math.sqrt(1 - e * e) * Math.sign(-ev[0] || 1)); }
    return p;
  },
  put: (p) => ({ S: [-2, 20], P: 'n', R: 'w', ...(p.H && p.a > 0 ? { H: 's', K: 'ne', C: 's', B: 'n', D: 'sw' } : {}) }),
  measure: (p, s) => ({ kind: p.e < 0.012 ? 0 : p.a === Infinity ? 2 : p.a > 0 ? 1 : 3, v: s.speed, L: p.L / 10, axis: p.a / 5, e: p.e }),
  claims: (p, s) => { if (!p.H) return []; const [sp, ph] = [p.sp, far(P, p.H)]; const pk = p.K ? inner(sub(p.K, P), unit(sub(p.H, P))) : 0; return [['the axis from both foci', p.a > 0 ? sp + ph : ph - sp, 2 * Math.abs(p.a)], ...(p.a > 0 ? [['SP + PH is to PH as 2SP + 2KP to L', (sp + ph) * p.L, ph * (2 * sp + 2 * pk)]] : []), ['the body leaves along PR', Math.min(...curve(p.on, -p.most, p.most, 4000).map((q) => far(q, P))), 0, 0.6]]; },
  draw(p, s, l) {
    const path_ = curve(p.on, -p.most, p.most, 360).filter(([x, y]) => x > -400 && x < 750 && y > -400 && y < 700);
    return [trace(path_, { 'stroke-width': 2 }), l('SP', { 'stroke-width': 1.6 }), arrow(P, p.R, { 'stroke-width': 2.6 }), seg(P, add(P, p.dir, -30), THIN), p.H && far(p.H, S) < 900 ? [p.a > 0 ? seg(P, p.H, THIN) : '', p.a > 0 ? l('SK', DOTS) : '', seg(p.a > 0 ? p.D : S, p.a > 0 ? p.on(180) : p.H, THIN), p.B ? [seg(p.C, p.B, THIN), l('BH', DOTS)] : '', spot(p.H, 2.6)] : '', spot(S, 4.4), spot(P, 4)];
  },
  say: {
    en: (n) => [`At this speed, square to SP, the orbit is a circle.`, `At ${n.v} % of the speed of a circle, the orbit is an ellipse. Its latus rectum L is ${num(n.L, 1)}, and SP is 7.3.`, `At ${n.v} % of the speed of a circle, the orbit is a parabola: the body does not come back.`, `At ${n.v} % of the speed of a circle, the orbit is an hyperbola: the body does not come back.`][n.kind],
    'es-MX': (n) => [`A esta velocidad, perpendicular a SP, la órbita es un círculo.`, `Al ${n.v} % de la velocidad de un círculo, la órbita es una elipse. Su lado recto L mide ${num(n.L, 1)}, y SP, 7.3.`, `Al ${n.v} % de la velocidad de un círculo, la órbita es una parábola: el cuerpo no regresa.`, `Al ${n.v} % de la velocidad de un círculo, la órbita es una hipérbola: el cuerpo no regresa.`][n.kind],
  },
  table: { en: ['Quantity', 'Measure'], 'es-MX': ['Cantidad', 'Medida'] },
  rows: (n, s, lang) => (lang === 'en' ? [['Orbit', ['circle', 'ellipse', 'parabola', 'hyperbola'][n.kind]], ['Latus rectum L', num(n.L, 1)], ['Principal axis', n.kind === 2 ? 'without end' : num(Math.abs(n.axis), 1)], ['Distance of the foci, with the axis as 1', num(n.e, 2)]] : [['Órbita', ['círculo', 'elipse', 'parábola', 'hipérbola'][n.kind]], ['Lado recto L', num(n.L, 1)], ['Eje principal', n.kind === 2 ? 'sin fin' : num(Math.abs(n.axis), 1)], ['Distancia de los focos, con el eje como 1', num(n.e, 2)]]),
  summary: {
    en: 'A body is let go from P in the direction PR, and is drawn to S by a force reciprocally as the square of the distance. The other focus H lies on the line that makes with the tangent the same angle as SP. As the speed is raised the orbit is an ellipse, longer and longer, then a parabola, then an hyperbola.',
    'es-MX': 'Un cuerpo se suelta desde P en la dirección PR y es atraído hacia S por una fuerza recíprocamente como el cuadrado de la distancia. El otro foco H está en la recta que hace con la tangente el mismo ángulo que SP. Al aumentar la velocidad la órbita es una elipse, cada vez más larga, luego una parábola y luego una hipérbola.',
  },
  plates: [
    ['ellipse', {}, 'Let go from P along PR at a moderate speed, the body describes an ellipse with its foci in S and H.', 'Soltado desde P a lo largo de PR con velocidad moderada, el cuerpo describe una elipse con sus focos en S y H.'],
    ['circle', { speed: 100, way: 90 }, 'At a certain speed, square to SP, the orbit is a circle.', 'A cierta velocidad, perpendicular a SP, la órbita es un círculo.'],
    ['hyperbola', { speed: 160 }, 'At a great speed the orbit is an hyperbola, and the body does not come back.', 'A gran velocidad la órbita es una hipérbola, y el cuerpo no regresa.'],
  ],
});
//== any-centre-in-an-ellipse
const C = [172, 150];
const [AX, BX] = [136, 112];
const on = (d) => [C[0] + AX * Math.cos(d * RAD), C[1] - BX * Math.sin(d * RAD)];
const FIGURE = GEO({
  about: 'An ellipse described about any centre of force, and the rule for the force.',
  size: [344, 300],
  title: { en: 'Any centre in an ellipse', 'es-MX': 'Cualquier centro en una elipse' },
  sliders: [
    { key: 'place', min: 95, max: 165, at: 116, en: 'Place of P', 'es-MX': 'Lugar de P', tell: (v) => `${v}°` },
    { key: 'off', min: -70, max: 80, at: 56, en: 'Place of the centre R', 'es-MX': 'Lugar del centro R' },
  ],
  place(s) { const P = on(s.place); const t = unit([-AX * Math.sin(s.place * RAD), -BX * Math.cos(s.place * RAD)]); const R = [C[0] + s.off, C[1] - 22]; return { C, P, R, G: cross(C, sub(P, R), P, t), t }; },
  put: { C: 's', P: 'n', R: 'e', G: 'nw' },
  measure(p, s) { const f = (d) => { const q = on(d); const t = [-AX * Math.sin(d * RAD), -BX * Math.cos(d * RAD)]; const g = cross(C, sub(q, p.R), q, t); return far(C, g) ** 3 / far(p.R, q) ** 2; }; const all = curve(f, 0, 360, 180); return { f, part: f(s.place) / Math.max(...all), rp: far(p.R, p.P) / 10, cg: far(C, p.G) / 10 }; },
  draw(p, s, l) { const n = this.measure(p, s); const places = Array.from({ length: 72 }, (_, i) => i * 5); const most = Math.max(...places.map(n.f)); return [tag('g', { opacity: 0.55 }, places.map((d) => { const q = on(d); return seg(q, add(q, unit(sub(p.R, q)), (30 * n.f(d)) / most), THIN); }).join('')), trace(curve(on, 0, 360, 120), { 'stroke-width': 1.7 }), seg(add(p.G, p.t, 12), add(p.P, p.t, -34)), l('PR PC', { 'stroke-width': 1.8 }), l('CG', { ...DOTS, 'stroke-width': 1.6 }), spot(p.R, 4), spot(C, 3), spot(p.P, 4)]; },
  say: {
    en: (n) => `CG is ${num(n.cg, 1)} and RP is ${num(n.rp, 1)}. The force, as CG³ ÷ RP², is ${num(n.part, 2)} of the greatest in this orbit.`,
    'es-MX': (n) => `CG mide ${num(n.cg, 1)} y RP, ${num(n.rp, 1)}. La fuerza, como CG³ ÷ RP², es ${num(n.part, 2)} de la mayor de esta órbita.`,
  },
  table: { en: ['Line', 'Length'], 'es-MX': ['Línea', 'Largo'] },
  rows: (n) => [['CG', num(n.cg, 2)], ['RP', num(n.rp, 2)], ['CG³ ÷ RP²', num(n.cg ** 3 / n.rp ** 2, 2)]],
  summary: {
    en: 'An ellipse with its centre C, described by a body P that is drawn to any point R. CG is drawn from C parallel to RP and meets the tangent in G. The force is as the cube of CG divided by the square of RP. The strokes show it round the orbit. With R in C, CG and RP are equal and the force is as the distance; with R in a focus, CG never changes and the force is reciprocally as the square of the distance.',
    'es-MX': 'Una elipse de centro C, recorrida por un cuerpo P atraído hacia un punto R cualquiera. CG se traza desde C paralela a RP y encuentra la tangente en G. La fuerza es como el cubo de CG dividido entre el cuadrado de RP. Los trazos la muestran alrededor de la órbita. Con R en C, CG y RP son iguales y la fuerza es como la distancia; con R en un foco, CG no cambia nunca y la fuerza es recíprocamente como el cuadrado de la distancia.',
  },
  plates: [['any-centre', {}, 'The ellipse with its centre C, a centre of force R, and CG parallel to RP.', 'La elipse con su centro C, un centro de fuerza R, y CG paralela a RP.']],
});
