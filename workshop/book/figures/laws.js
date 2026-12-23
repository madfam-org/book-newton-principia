//== shot-from-a-mountain
const [O, R, TOP] = [[170, 168], 104, 118];
/** The path of a shot let go level at the top, at `v` of the speed that keeps a body in a circle: the conic with the centre of the earth for focus. */
function flight(v) {
  const k = v * v;
  const e = Math.abs(k - 1);
  const l = TOP * k;
  const r = (f) => l / (1 + (k - 1) * Math.cos(f * RAD));
  let fall = null;
  for (let f = 0; f <= 180 && fall === null; f += 0.25) if (r(f) <= R) fall = f;
  const end = fall ?? (k >= 2 ? Math.acos(-1 / e) / RAD - 4 : 360);
  return { fall, end, open: k >= 2, at: (f) => polar(O, 90 - f, r(f)) };
}
const FIGURE = GEO({
  about: 'A leaden ball shot level from the top of a mountain, with more and more speed, until it does not come down.',
  size: [340, 330],
  title: { en: 'The shot from a mountain', 'es-MX': 'El tiro desde una montaña' },
  sliders: [{ key: 'speed', min: 10, max: 150, at: 85, en: 'Speed', 'es-MX': 'Velocidad', tell: (v) => `${v} %` }],
  place: () => ({ C: O, V: [O[0], O[1] - TOP] }),
  put: {},
  measure: (p, s) => { const f = flight(s.speed / 100); return { v: s.speed, fall: f.fall, open: f.open }; },
  draw(p, s) {
    const now = flight(s.speed / 100);
    const way = (f, o) => trace(curve(f.at, 0, f.end, 160).filter(([x, y]) => x > -40 && x < 380 && y > -40 && y < 370), o);
    return [
      circle(...O, R, { fill: 'currentColor', 'fill-opacity': 0.06 }),
      poly([polar(O, 97, R - 1), p.V, polar(O, 83, R - 1)], { fill: 'currentColor', 'stroke-width': 1 }),
      [40, 70, 80, 92].filter((v) => v < s.speed - 3).map((v) => way(flight(v / 100), DOTS)),
      way(now, BOLD),
      now.fall !== null ? spot(now.at(now.fall), 4) : '',
    ];
  },
  say: {
    en: (n) => (n.fall !== null ? `At ${n.v} % of the speed of a circular orbit, the ball comes down ${Math.round(n.fall)}° round the Earth.` : n.open ? `At ${n.v} % of the speed of a circular orbit, the ball goes off and does not come back.` : `At ${n.v} % of the speed of a circular orbit, the ball goes quite round and returns to the mountain.`),
    'es-MX': (n) => (n.fall !== null ? `Al ${n.v} % de la velocidad de una órbita circular, la bala cae a ${Math.round(n.fall)}° de la montaña.` : n.open ? `Al ${n.v} % de la velocidad de una órbita circular, la bala se aleja y no vuelve.` : `Al ${n.v} % de la velocidad de una órbita circular, la bala da la vuelta y regresa a la montaña.`),
  },
  table: { en: ['Speed, with a circular orbit as 100', 'Where it falls'], 'es-MX': ['Velocidad, con la órbita circular como 100', 'Dónde cae'] },
  rows: (n, s, lang) => [40, 70, 80, 92, n.v].map((v) => { const f = flight(v / 100); return [v, f.fall !== null ? `${Math.round(f.fall)}°` : f.open ? { en: 'does not return', 'es-MX': 'no regresa' }[lang] : { en: 'goes round', 'es-MX': 'da la vuelta' }[lang]]; }),
  summary: {
    en: 'The Earth, with a mountain much higher than any there is, and the paths of balls shot level from its top with no air to stop them. A faster ball falls farther round the Earth; at a certain speed the ball never reaches the ground and goes round; at a greater speed it goes off for good.',
    'es-MX': 'La Tierra, con una montaña mucho más alta que cualquiera, y los caminos de balas tiradas a nivel desde la cima, sin ayre que las frene. La bala más veloz cae más lejos; a cierta velocidad no toca nunca el suelo y da la vuelta; a una velocidad mayor se aleja para siempre.',
  },
  plates: [
    ['falling', { speed: 85 }, 'Shots of growing speed from the top of a mountain: each comes down farther round the Earth.', 'Tiros de velocidad creciente desde la cima de una montaña: cada uno cae más lejos.'],
    ['going-round', { speed: 100 }, 'With speed enough, the ball goes round the whole Earth and does not fall.', 'Con velocidad suficiente, la bala da la vuelta a la Tierra y no cae.'],
  ],
});
//== water-in-a-vessel
const [CX, TOPY, HALF, DEEP] = [170, 118, 78, 120];
const level = 70;
const FIGURE = GEO({
  about: 'The vessel hung by a twisted cord: where the water is flat, where it is hollow, and which motion goes with which.',
  size: [340, 268],
  title: { en: 'The vessel and the water', 'es-MX': 'El vaso y el agua' },
  steps: { max: 3, at: 3, everyMs: 1700 },
  glideMs: 1100,
  place: () => ({}),
  put: {},
  measure: (p, s) => { const k = Math.round(s.step); return { k, vessel: k > 0, water: [0, 0, 0.5, 1][k], hollow: [0, 0, 0.25, 1][k] }; },
  draw(p, s) {
    const k = s.step;
    const spin = Math.max(0, (k - 1) / 2);
    const turning = Math.min(1, k);
    const dip = 46 * spin * spin;
    const y0 = TOPY + DEEP - level;
    // Water keeps its bulk: a paraboloid stands as much above the first level at the side as it sinks under it in the middle.
    const surf = (x) => y0 + dip / 2 - dip * (x / HALF) ** 2;
    const top = curve((x) => [CX + x, surf(x)], -HALF, HALF, 40);
    const whirl = (y, rx, much) => (much < 0.05 ? '' : path(`M ${at(CX - rx)} ${at(y)} A ${at(rx)} ${at(rx * 0.17)} 0 0 0 ${at(CX + rx)} ${at(y)}`, { 'stroke-width': 0.6 + 1.6 * much }) + poly([[CX + rx + 4.5, y + 3], [CX + rx - 4.5, y + 3], [CX + rx + 1, y - 7]], { fill: 'currentColor', stroke: 'none', opacity: Math.min(1, much * 3) }));
    const twist = Array.from({ length: 9 }, (_, i) => seg([CX - 3.5, 12 + i * 7.6], [CX + 3.5, 12 + i * 7.6 + 4 * (1 - 0.75 * Math.min(1, k / 3))], { 'stroke-width': 1.1 }));
    return [
      poly([...top, [CX + HALF, TOPY + DEEP], [CX - HALF, TOPY + DEEP]], WASH), trace(top, { 'stroke-width': 1.6 }),
      path(`M ${CX - HALF} ${TOPY} V ${TOPY + DEEP} H ${CX + HALF} V ${TOPY}`, { 'stroke-width': 2.4 }),
      seg([CX - HALF, TOPY], [CX, 84], { 'stroke-width': 1.2 }), seg([CX + HALF, TOPY], [CX, 84], { 'stroke-width': 1.2 }), seg([CX - 3.5, 6], [CX - 3.5, 84], { 'stroke-width': 1 }), seg([CX + 3.5, 6], [CX + 3.5, 84], { 'stroke-width': 1 }), twist,
      whirl(TOPY + DEEP + 7, HALF + 14, turning), whirl(TOPY + DEEP - 22, HALF * 0.6, spin),
    ];
  },
  say: {
    en: (n) => ['The cord is twisted; the vessel and the water are at rest. The water is flat.', 'The vessel turns and the water does not yet. Their relative motion is greatest, and the water is flat.', 'The water begins to turn with the vessel. It leaves the middle and climbs the sides.', 'The water turns as fast as the vessel. Their relative motion is none, and the water is most hollow.'][n.k],
    'es-MX': (n) => ['La cuerda está torcida; el vaso y el agua están quietos. El agua está plana.', 'El vaso gira y el agua todavía no. Su movimiento relativo es el mayor, y el agua está plana.', 'El agua empieza a girar con el vaso. Deja el centro y sube por los lados.', 'El agua gira tan aprisa como el vaso. No hay movimiento relativo, y el agua está más honda que nunca.'][n.k],
  },
  table: { en: ['Moment', 'Water moves against the vessel', 'Water truly turns', 'Surface'], 'es-MX': ['Momento', 'El agua se mueve respecto del vaso', 'El agua gira de verdad', 'Superficie'] },
  rows: (n, s, lang) => (lang === 'en' ? [[1, 'no', 'no', 'flat'], [2, 'most', 'no', 'flat'], [3, 'less', 'a little', 'a little hollow'], [4, 'no', 'most', 'most hollow']] : [[1, 'no', 'no', 'plana'], [2, 'lo más', 'no', 'plana'], [3, 'menos', 'un poco', 'algo honda'], [4, 'no', 'lo más', 'lo más honda']]),
  summary: {
    en: 'A vessel half full of water hangs by a twisted cord, seen cut through the middle, in four moments. While only the vessel turns the water stays flat; as the water takes up the turning it sinks in the middle and climbs the sides; when both turn together it is most hollow. The hollow follows the true turning of the water, and not its motion against the vessel.',
    'es-MX': 'Un vaso con agua hasta la mitad cuelga de una cuerda torcida, visto en corte, en cuatro momentos. Mientras sólo gira el vaso el agua sigue plana; al tomar el giro baja en el centro y sube por los lados; cuando los dos giran juntos es cuando está más honda. El hueco sigue al giro verdadero del agua, y no a su movimiento respecto del vaso.',
  },
  plates: [
    ['vessel-turns', { step: 1 }, 'The vessel turns and the water does not yet: the water stays flat.', 'El vaso gira y el agua todavía no: el agua sigue plana.'],
    ['both-turn', { step: 3 }, 'The water turns with the vessel: it sinks in the middle and climbs the sides.', 'El agua gira con el vaso: baja en el centro y sube por los lados.'],
  ],
});
//== two-forces-joined
const A0 = [62, 44];
const FIGURE = GEO({
  about: 'A body driven by two forces at once is, at each time, in the diagonal.',
  size: [340, 200],
  title: { en: 'Two forces joined', 'es-MX': 'Dos fuerzas juntas' },
  sliders: [
    { key: 'time', min: 0, max: 100, at: 60, en: 'Time', 'es-MX': 'Tiempo', tell: (v) => `${v} %` },
    { key: 'force', min: 30, max: 100, at: 75, en: 'Force N', 'es-MX': 'Fuerza N' },
  ],
  place(s) { const k = s.time / 100; const A = A0; const B = add(A, [190, 0]); const u = [-0.42 * s.force, 1.2 * s.force]; const C = add(A, u); const D = add(B, u); return { A, B, C, D, m: mix(A, B, k), n: mix(A, C, k), d: mix(A, D, k) }; },
  put: { A: 'nw', B: 'ne', C: 'sw', D: 'se' },
  measure: (p, s) => ({ t: s.time, ab: far(p.A, p.m), ac: far(p.A, p.n), ad: far(p.A, p.d) }),
  claims: (p, s) => [['the body is in the diagonal', outer(sub(p.d, p.A), sub(p.D, p.A)), 0, 1e-6], ['by both forces', far(p.d, add(p.m, sub(p.n, p.A))), 0]],
  draw: (p, s, l) => [l('AB BD DC CA'), l('AD', THIN), seg(p.m, p.d, DOTS), seg(p.n, p.d, DOTS), seg(p.A, p.d, BOLD), circle(...p.m, 3.4), circle(...p.n, 3.4), spot(p.d, 5)],
  say: {
    en: (n) => `At ${n.t} % of the time, each force alone would have carried the body ${n.t} % of its side; both together carry it ${n.t} % of AD.`,
    'es-MX': (n) => `Al ${n.t} % del tiempo, cada fuerza sola habría llevado el cuerpo al ${n.t} % de su lado; las dos juntas lo llevan al ${n.t} % de AD.`,
  },
  table: { en: ['Line', 'Length', 'Described so far'], 'es-MX': ['Línea', 'Largo', 'Recorrido'] },
  rows: (n) => [['AB', num(190 / 10, 1), num(n.ab / 10, 1)], ['AC', num(n.t ? (n.ac / n.t) * 10 : 0, 1), num(n.ac / 10, 1)], ['AD', num(n.t ? (n.ad / n.t) * 10 : 0, 1), num(n.ad / 10, 1)]],
  summary: {
    en: 'The parallelogram ABDC. One force alone would carry the body from A to B, the other from A to C, in the same time. The body under both is always at the corner of a smaller parallelogram of the same shape, and so in the diagonal AD.',
    'es-MX': 'El paralelogramo ABDC. Una fuerza sola llevaría el cuerpo de A a B y la otra de A a C, en el mismo tiempo. Con las dos, el cuerpo está siempre en la esquina de un paralelogramo menor de la misma forma, y así en la diagonal AD.',
  },
  plates: [
    ['diagonal', { time: 100 }, 'The parallelogram ABDC and its diagonal AD, the way of the body under both forces.', 'El paralelogramo ABDC y su diagonal AD, el camino del cuerpo con las dos fuerzas.'],
    ['on-the-way', { time: 60 }, 'Part of the way: the body has gone the same part of AB, of AC and of AD.', 'A medio camino: el cuerpo ha recorrido la misma parte de AB, de AC y de AD.'],
  ],
});
//== wheel-and-weights
const [CO, OLONG] = [[178, 112], 104];
const FIGURE = GEO({
  about: 'Two weights on unequal arms of a wheel: the part of the weight A that turns it, and the weight P that holds it.',
  size: [340, 310],
  title: { en: 'The wheel and its weights', 'es-MX': 'La rueda y sus pesos' },
  sliders: [{ key: 'arm', min: 35, max: 95, at: 62, en: 'Arm OK', 'es-MX': 'Brazo OK' }],
  place(s) {
    const ok = (OLONG * s.arm) / 100;
    const K = [CO[0] - ok, CO[1]]; const L = [CO[0] + OLONG, CO[1]];
    const D = [K[0], CO[1] + Math.sqrt(OLONG ** 2 - ok ** 2)]; const A = [K[0], Math.min(D[1] + 118, 282)];
    const u = unit(sub(D, CO)); const C = foot(D, A, u);
    return { O: CO, K, L, D, A, C, M: [K[0], 44], N: [L[0], 72], P: [L[0], 236] };
  },
  put: { O: 'n', K: 'w', L: 'e', M: 'w', N: 'e', D: 'w', C: 'e', A: [-20, 6], P: [22, 6] },
  measure: (p) => ({ ok: far(p.O, p.K) / 10, ol: OLONG / 10, dc: far(p.D, p.C), da: far(p.D, p.A), ac: far(p.A, p.C), p: (10 * far(p.O, p.K)) / OLONG }),
  claims: (p, s, n) => [['DC is to DA as OK to OD', n.dc / n.da, n.ok / n.ol], ['OD = OL', far(p.O, p.D), OLONG], ['a right angle in C', inner(sub(p.A, p.C), sub(p.D, p.C)), 0, 1e-6]],
  draw: (p, s, l) => [circle(...CO, OLONG, { ...THIN, 'stroke-opacity': 0.5 }), l('MA NP'), l('KL'), l('OM ON', THIN), l('OD'), l('AC', THIN), l('DC', BOLD), circle(...p.A, 12, { fill: '#fafbfc' }), circle(...p.A, 12, WASH), circle(...p.P, 12 * Math.cbrt(OLONG ? far(p.O, p.K) / OLONG : 1), { fill: '#fafbfc' }), circle(...p.P, 12 * Math.cbrt(far(p.O, p.K) / OLONG), WASH), spot(CO, 3)],
  say: {
    en: (n) => `OK is to OL as ${num(n.ok, 1)} to ${num(n.ol, 1)}. If A weighs 10, the part DC that turns the wheel is ${num((10 * n.dc) / n.da, 1)}, and P weighs ${num(n.p, 1)}.`,
    'es-MX': (n) => `OK es a OL como ${num(n.ok, 1)} a ${num(n.ol, 1)}. Si A pesa 10, la parte DC que mueve la rueda es ${num((10 * n.dc) / n.da, 1)}, y P pesa ${num(n.p, 1)}.`,
  },
  table: { en: ['Quantity', 'Measure'], 'es-MX': ['Cantidad', 'Medida'] },
  rows: (n, s, lang) => (lang === 'en' ? [['Arm OK', num(n.ok, 1)], ['Arm OL', num(n.ol, 1)], ['Weight A', 10], ['Part DC of the weight A', num((10 * n.dc) / n.da, 1)], ['Weight P that holds it', num(n.p, 1)]] : [['Brazo OK', num(n.ok, 1)], ['Brazo OL', num(n.ol, 1)], ['Peso A', 10], ['Parte DC del peso A', num((10 * n.dc) / n.da, 1)], ['Peso P que lo detiene', num(n.p, 1)]]),
  summary: {
    en: 'A wheel with centre O. The weight A hangs by the cord MA at the distance OK from the centre, and the weight P by the cord NP at the greater distance OL. The weight A, drawn as DA, is parted into AC, which only pulls the spoke OD away from the centre, and DC, which turns the wheel. DC is to DA as OK is to OL, and so are the weights P and A when neither moves the other.',
    'es-MX': 'Una rueda de centro O. El peso A cuelga de la cuerda MA a la distancia OK del centro, y el peso P de la cuerda NP a la distancia mayor OL. El peso A, dibujado como DA, se parte en AC, que sólo aleja el rayo OD del centro, y DC, que mueve la rueda. DC es a DA como OK a OL, y así son los pesos P y A cuando ninguno mueve al otro.',
  },
  plates: [
    ['unequal-arms', {}, 'The weights A and P on the unequal arms OK and OL. The part DC of the weight DA turns the wheel.', 'Los pesos A y P en los brazos desiguales OK y OL. La parte DC del peso DA mueve la rueda.'],
    ['short-arm', { arm: 38 }, 'A shorter arm OK: less of the weight A turns the wheel, and a smaller weight P holds it.', 'Un brazo OK más corto: menos del peso A mueve la rueda, y un peso P menor lo detiene.'],
  ],
});
//== weight-on-a-plane
const PP = [128, 208];
const TALL = 150;
const FIGURE = GEO({
  about: 'A weight held partly by a cord and partly by an oblique plane, and how much each of them bears.',
  size: [340, 280],
  title: { en: 'A weight on an oblique plane', 'es-MX': 'Un peso en un plano inclinado' },
  sliders: [
    { key: 'slope', min: 15, max: 60, at: 42, en: 'Slope of the plane', 'es-MX': 'Inclinación del plano', tell: (v) => `${v}°` },
    { key: 'cord', min: 20, max: 85, at: 66, en: 'Rise of the cord', 'es-MX': 'Elevación de la cuerda', tell: (v) => `${v}°` },
  ],
  place(s) {
    const n = (TALL * Math.sin(s.slope * RAD)) / Math.cos((s.cord - s.slope) * RAD);
    return { p: PP, H: [PP[0], PP[1] - TALL], N: polar(PP, s.cord, n), G: polar(PP, s.slope, 118), g: polar(PP, s.slope, -66), Q: polar(PP, s.cord + 90, 74), q: polar(PP, s.cord + 90, -40) };
  },
  put: (p, s) => ({ p: [-4, 27], H: 'nw', N: s.cord - s.slope < 14 ? 'se' : 'ne', G: 'e', Q: 'w' }),
  measure: (p) => ({ cord: (10 * far(p.p, p.N)) / TALL, plane: (10 * far(p.H, p.N)) / TALL }),
  claims: (p, s) => [['HN is square to the plane', inner(sub(p.H, p.N), sub(p.G, p.p)), 0, 1e-6]],
  draw: (p, s, l) => [l('gG', { 'stroke-width': 1.8 }), l('qQ', DOTS), l('pH'), arrow(p.p, p.N), arrow(p.N, p.H), circle(...PP, 9, { fill: '#fafbfc' }), circle(...PP, 9, WASH)],
  say: {
    en: (n) => `If the weight p is 10, the cord bears ${num(n.cord, 1)}, as pN, and the plane pG bears ${num(n.plane, 1)}, as HN.`,
    'es-MX': (n) => `Si el peso p es 10, la cuerda carga ${num(n.cord, 1)}, como pN, y el plano pG carga ${num(n.plane, 1)}, como HN.`,
  },
  table: { en: ['Line', 'Force, with the weight as 10'], 'es-MX': ['Línea', 'Fuerza, con el peso como 10'] },
  rows: (n) => [['pH', 10], ['pN', num(n.cord, 1)], ['HN', num(n.plane, 1)]],
  summary: {
    en: 'The weight p rests on the oblique plane pG and hangs by the cord pN. The upright line pH is its weight. HN is drawn square to the plane: then pN is what the cord bears and HN what the plane bears. The dotted line pQ is the plane, square to the cord, that would do the work of the cord.',
    'es-MX': 'El peso p descansa en el plano inclinado pG y cuelga de la cuerda pN. La línea vertical pH es su peso. HN se traza perpendicular al plano: entonces pN es lo que carga la cuerda y HN lo que carga el plano. La línea punteada pQ es el plano, perpendicular a la cuerda, que haría el trabajo de la cuerda.',
  },
  plates: [
    ['cord-and-plane', {}, 'The weight pH parted between the cord, as pN, and the oblique plane, as HN.', 'El peso pH repartido entre la cuerda, como pN, y el plano inclinado, como HN.'],
    ['cord-along-the-plane', { slope: 35, cord: 35 }, 'The cord drawn along the plane: it bears its least.', 'La cuerda tendida a lo largo del plano: carga lo menos posible.'],
  ],
});
//== path-of-a-projectile
const FIGURE = GEO({
  about: 'A body thrown and falling at once: what the throw gives, what the fall gives, and the parabola of both.',
  size: [340, 300],
  title: { en: 'Throw and fall', 'es-MX': 'Tiro y caída' },
  sliders: [
    { key: 'time', min: 0, max: 100, at: 60, en: 'Time', 'es-MX': 'Tiempo', tell: (v) => `${v} %` },
    { key: 'rise', min: -5, max: 26, at: 18, en: 'Rise of the throw', 'es-MX': 'Elevación del tiro', tell: (v) => `${v}°` },
  ],
  place(s) {
    const k = s.time / 100; const A = [48, 128]; const B = polar(A, s.rise, 210); const C = [48, 268]; const D = add(B, sub(C, A));
    const e = (f) => add(mix(A, B, f), [0, (C[1] - A[1]) * f * f]);
    return { A, B, C, D, b: mix(A, B, k), c: [A[0], A[1] + (C[1] - A[1]) * k * k], E: e(0.5), d: e(k) };
  },
  put: (p, s) => ({ A: 'nw', B: 'ne', C: 'sw', D: 'e', E: 'ne' }),
  measure: (p, s) => ({ t: s.time, fall: (s.time / 100) ** 2 * 100 }),
  claims: (p, s) => [['the fall is as the square of the time', far(p.b, p.d), 140 * (s.time / 100) ** 2, 1e-6]],
  draw(p, s, l) { const e = (f) => add(mix(p.A, p.B, f), [0, 140 * f * f]); return [l('AB AC'), l('BD CD', THIN), trace(curve(e, 0, 1), DOTS), trace(curve(e, 0, Math.max(0.001, s.time / 100)), BOLD), seg(p.b, p.d, THIN), seg(p.c, p.d, THIN), circle(...p.b, 3.4), circle(...p.c, 3.4), spot(p.d, 5)]; },
  say: {
    en: (n) => `At ${n.t} % of the time, the throw has given ${n.t} % of AB, and the fall ${num(n.fall, 0)} % of AC.`,
    'es-MX': (n) => `Al ${n.t} % del tiempo, el tiro ha dado el ${n.t} % de AB, y la caída el ${num(n.fall, 0)} % de AC.`,
  },
  table: { en: ['Time', 'Part of AB', 'Part of AC'], 'es-MX': ['Tiempo', 'Parte de AB', 'Parte de AC'] },
  rows: (n) => [20, 40, 60, 80, 100].map((t) => [`${t} %`, `${t} %`, `${(t * t) / 100} %`]),
  summary: {
    en: 'By the throw alone the body would go from A to B, and by the fall alone from A to C, in the same time. The equal parts of AB are passed in equal times; the parts of AC are as the squares of the times. The body under both follows the curve AED, a parabola that touches AB in A.',
    'es-MX': 'Con el tiro solo el cuerpo iría de A a B, y con la caída sola de A a C, en el mismo tiempo. Las partes iguales de AB se pasan en tiempos iguales; las partes de AC son como los cuadrados de los tiempos. Con los dos, el cuerpo sigue la curva AED, una parábola que toca a AB en A.',
  },
  plates: [
    ['parabola', { time: 100 }, 'The throw AB, the fall AC, and the parabola AED that the body describes.', 'El tiro AB, la caída AC y la parábola AED que describe el cuerpo.'],
    ['on-the-way', { time: 60 }, 'At six tenths of the time: six tenths of the throw, and thirty-six hundredths of the fall.', 'A los seis décimos del tiempo: seis décimos del tiro y treinta y seis centésimos de la caída.'],
  ],
});
//== two-pendulums
const LONG = 132;
const BACK = { wool: 5 / 9, glass: 15 / 16, hard: 1, soft: 0 };
const FIGURE = GEO({
  about: 'Newton’s trial with two pendulums: the motion of both together before and after they strike.',
  size: [360, 212],
  title: { en: 'The two pendulums', 'es-MX': 'Los dos péndulos' },
  select: { key: 'stuff', values: ['wool', 'glass', 'hard', 'soft'], at: 'wool', en: ['Balls of', 'wool', 'glass', 'perfect spring', 'clay, with no spring'], 'es-MX': ['Bolas de', 'lana', 'vidrio', 'resorte perfecto', 'barro, sin resorte'] },
  sliders: [
    { key: 'swing', min: 4, max: 16, at: 12, en: 'Chord TA', 'es-MX': 'Cuerda TA' },
    { key: 'other', min: 4, max: 20, at: 6, en: 'Weight of B, with A as 10', 'es-MX': 'Peso de B, con A como 10' },
  ],
  steps: { max: 2, at: 2, everyMs: 900 },
  glideMs: 800,
  measure(p, s) {
    const e = BACK[s.stuff]; const [ma, mb, v] = [10, s.other, s.swing];
    const together = (ma * v) / (ma + mb);
    const va = together - (e * v * mb) / (ma + mb); const vb = together + (e * v * ma) / (ma + mb);
    return { va, vb, before: ma * v, a: ma * va, b: mb * vb, e, k: Math.round(s.step) };
  },
  place(s) {
    const [ra, rb] = [13, 13 * Math.cbrt(s.other / 10)];
    const C = [180 - ra, 26]; const D = [180 + rb, 26];
    const n = this.measure(null, s);
    // The chord of the arc is the speed at the lowest point: 32 of the scale would be a chord of twice the string.
    const turn = (v) => 2 * Math.asin(Math.min(1, Math.abs(v) / 32)) * Math.sign(v || 1) / RAD;
    const hang = (from, deg) => polar(from, 270 + deg, LONG);
    const k = s.step; const swingA = k <= 1 ? -turn(s.swing) * Math.sqrt(1 - k * k) : turn(n.va) * Math.sin((k - 1) * 90 * RAD); const swingB = k <= 1 ? 0 : turn(n.vb) * Math.sin((k - 1) * 90 * RAD);
    return { C, D, A: hang(C, swingA), B: hang(D, swingB), a: hang(C, 0), b: hang(D, 0), T: hang(C, -turn(s.swing)), t: hang(C, turn(n.va)), l: hang(D, turn(n.vb)), ra, rb };
  },
  put: (p, s) => ({ A: [0, 6], B: [0, 6], C: 'nw', D: 'ne', T: [-24, 8], ...(s.step > 1 ? { t: [0, 34], l: [24, 14] } : {}) }),
  claims: (p, s, n) => [['the sum of the motions is kept', n.a + n.b, n.before], ['they part as the spring gives', n.vb - n.va, n.e * s.swing]],
  draw(p, s, l) {
    const bow = (c, from, to) => { const [f, g] = [from, to].map((q) => Math.atan2(q[1] - c[1], q[0] - c[0]) / RAD); return trace(curve((d) => [c[0] + Math.cos(d * RAD) * LONG, c[1] + Math.sin(d * RAD) * LONG], f, g, 30), THIN); };
    const ball = (q, r) => circle(...q, r, { fill: '#fafbfc' }) + circle(...q, r, { fill: 'currentColor', 'fill-opacity': 0.14 });
    return [seg([60, 26], [300, 26], { 'stroke-width': 2 }), bow(p.C, p.T, p.a), seg(p.T, p.a, DOTS), s.step > 1 ? [bow(p.C, p.a, p.t), bow(p.D, p.b, p.l), seg(p.a, p.t, DOTS), seg(p.b, p.l, DOTS)] : '', seg(p.C, p.A), seg(p.D, p.B), ball(p.A, p.ra), ball(p.B, p.rb)];
  },
  say: {
    en: (n) => (n.k < 2 ? `A comes down with ${num(n.before, 0)} parts of motion, and B has none.` : `Before: ${num(n.before, 0)} parts of motion. After: ${num(n.a, 0)} in A and ${num(n.b, 0)} in B, together ${num(n.a + n.b, 0)}.`),
    'es-MX': (n) => (n.k < 2 ? `A baja con ${num(n.before, 0)} partes de movimiento, y B no tiene ninguna.` : `Antes: ${num(n.before, 0)} partes de movimiento. Después: ${num(n.a, 0)} en A y ${num(n.b, 0)} en B, juntas ${num(n.a + n.b, 0)}.`),
  },
  table: { en: ['Body', 'Weight', 'Speed before', 'Speed after', 'Motion before', 'Motion after'], 'es-MX': ['Cuerpo', 'Peso', 'Velocidad antes', 'Velocidad después', 'Movimiento antes', 'Movimiento después'] },
  rows: (n, s) => [['A', 10, s.swing, num(n.va, 1), num(n.before, 0), num(n.a, 0)], ['B', s.other, 0, num(n.vb, 1), 0, num(n.b, 0)]],
  summary: {
    en: 'Two balls hang side by side from C and D. A is let go from T and strikes B at rest. The chord of each arc measures the speed at the lowest point. The motion is the weight taken as many times as the speed: what A loses B gains, whatever the balls are made of. With wool they part at five ninths of the speed with which they met, and with glass at fifteen sixteenths, as in the text. The resistance of the air, which Newton allows for with the letters R, S and V, is left out here.',
    'es-MX': 'Dos bolas cuelgan juntas de C y D. A se suelta desde T y golpea a B, que está quieta. La cuerda de cada arco mide la velocidad en el punto más bajo. El movimiento es el peso tomado tantas veces como la velocidad: lo que A pierde lo gana B, sean de lo que sean las bolas. Las de lana se separan con cinco novenos de la velocidad con que se encontraron, y las de vidrio con quince dieciseisavos, como dice el texto. La resistencia del ayre, que Newton descuenta con las letras R, S y V, aquí se omite.',
  },
  plates: [
    ['before', { step: 0 }, 'A is drawn aside to T; B hangs at rest.', 'A se aparta hasta T; B cuelga quieta.'],
    ['after', { step: 2 }, 'After the stroke A rises to t and B to l. Their motions together are what A had before.', 'Después del golpe A sube a t y B a l. Sus movimientos juntos son el que A tenía antes.'],
  ],
});
//== earth-cut-in-two
const [CC, RR] = [[170, 128], 108];
const FIGURE = GEO({
  about: 'The Earth cut by a plane, and an equal part cut off on the other side: why the two parts weigh the same, each towards the other.',
  size: [340, 258],
  title: { en: 'The Earth cut in two', 'es-MX': 'La Tierra cortada en dos' },
  sliders: [{ key: 'cut', min: 10, max: 90, at: 60, en: 'Where EG cuts', 'es-MX': 'Dónde corta EG' }],
  place(s) { const x = (RR * s.cut) / 100; const y = Math.sqrt(RR * RR - x * x); const [a, b] = CC; return { E: [a - x, b - y], G: [a - x, b + y], H: [a + x, b - y], K: [a + x, b + y], F: [a - RR, b], I: [a + RR, b] }; },
  put: { E: 'nw', G: 'sw', H: 'ne', K: 'se', F: 'w', I: 'e' },
  measure(p, s) { const h = 1 - s.cut / 100; const cap = (100 * h * h * (3 - h)) / 4; return { cap, middle: 100 - 2 * cap }; },
  draw(p, s, l) {
    const cap = (side) => { const f = Math.acos(s.cut / 100) / RAD; return poly(curve((d) => polar(CC, side > 0 ? d : 180 - d, RR), -f, f, 40), { fill: 'currentColor', 'fill-opacity': 0.13, stroke: 'none' }); };
    return [cap(1), cap(-1), circle(...CC, RR), l('EG HK', { 'stroke-width': 1.8 }), arrow([p.H[0] + 26 * (1 - s.cut / 130), CC[1]], [p.H[0] - 22, CC[1]]), arrow([p.E[0] - 26 * (1 - s.cut / 130), CC[1]], [p.E[0] + 22, CC[1]])];
  },
  say: {
    en: (n) => `EFG holds ${num(n.cap, 1)} of 100 parts of the Earth, and HKI as many. Both lean alike on the ${num(100 - 2 * num(n.cap, 1), 1)} parts between them.`,
    'es-MX': (n) => `EFG tiene ${num(n.cap, 1)} de las 100 partes de la Tierra, y HKI otras tantas. Las dos cargan igual sobre las ${num(100 - 2 * num(n.cap, 1), 1)} de en medio.`,
  },
  table: { en: ['Part', 'Of 100 parts of the Earth'], 'es-MX': ['Parte', 'De 100 partes de la Tierra'] },
  rows: (n) => [['EFG', num(n.cap, 1)], ['EGKH', num(n.middle, 1)], ['HKI', num(n.cap, 1)]],
  summary: {
    en: 'The Earth cut by the plane EG into a smaller part EFG and a greater part. A plane HK on the other side cuts off HKI, equal to EFG. The middle part EGKH leans to neither side, so the force of the greater part on EFG is only that of HKI, which is the force of EFG itself.',
    'es-MX': 'La Tierra cortada por el plano EG en una parte menor EFG y otra mayor. Del otro lado, el plano HK corta HKI, igual a EFG. La parte de en medio EGKH no se inclina a ningún lado, de modo que la fuerza de la parte mayor sobre EFG es sólo la de HKI, que es la misma de EFG.',
  },
  plates: [['equal-parts', {}, 'The Earth cut by EG, and by HK at the same distance on the other side.', 'La Tierra cortada por EG, y por HK a la misma distancia del otro lado.']],
});
