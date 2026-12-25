/**
 * Generates every Lottie file in src/assets/lottie.
 * All artwork is original to this project, so there is nothing to license.
 * Edit a drawing below, then run: npm run lottie
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const OUT = fileURLToPath(new URL('../src/assets/lottie/', import.meta.url));
mkdirSync(OUT, { recursive: true });
const FPS = 60;

const GOLD = '#c9a673';
const GOLD_LIGHT = '#ecd2a8';
const ROSE = '#c2566b';
const ROSE_LIGHT = '#e9a3ac';
const MARIGOLD = '#eda63a';
const GREEN = '#25d366';

/* ---------- Lottie primitives ---------- */

const rgba = (hex) => [
  ...[1, 3, 5].map((i) => +(parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(3)),
  1,
];
const fixed = (k) => ({ a: 0, k });
const EASES = {
  out: [0.16, 1, 0.3, 1],
  inOut: [0.45, 0, 0.55, 1],
  back: [0.34, 1.5, 0.64, 1],
  linear: [0.33, 0.33, 0.67, 0.67],
};

/** keys: [[frame, value, ease?], ...]. The ease shapes the move to the next key. */
function anim(keys) {
  return {
    a: 1,
    k: keys.map(([t, v, ease = 'out'], idx) => {
      const s = Array.isArray(v) ? v : [v];
      if (idx === keys.length - 1) return { t, s };
      if (ease === 'hold') return { t, s, h: 1 };
      const [x1, y1, x2, y2] = EASES[ease];
      return { t, s, o: { x: x1, y: y1 }, i: { x: x2, y: y2 } };
    }),
  };
}
const prop = (v) => (v && v.a !== undefined ? v : fixed(v));

/** Parses absolute M, L, C and Z commands into Lottie bezier shapes. */
function path(d) {
  const tokens = d.match(/[MLCZ]|-?\d*\.?\d+/g);
  const shapes = [];
  let cur = null;
  let cmd = '';
  let i = 0;
  const num = () => Number(tokens[i++]);
  const add = (x, y) => {
    cur.v.push([x, y]);
    cur.i.push([0, 0]);
    cur.o.push([0, 0]);
  };
  while (i < tokens.length) {
    if (/[A-Z]/.test(tokens[i])) cmd = tokens[i++];
    if (cmd === 'M') {
      cur = { c: false, v: [], i: [], o: [] };
      shapes.push(cur);
      add(num(), num());
      cmd = 'L';
    } else if (cmd === 'L') {
      add(num(), num());
    } else if (cmd === 'C') {
      const [x1, y1, x2, y2, x, y] = [num(), num(), num(), num(), num(), num()];
      const last = cur.v.length - 1;
      cur.o[last] = [x1 - cur.v[last][0], y1 - cur.v[last][1]];
      add(x, y);
      cur.i[last + 1] = [x2 - x, y2 - y];
    } else if (cmd === 'Z') {
      cur.c = true;
    }
  }
  return shapes.map((k) => ({ ty: 'sh', ks: fixed(k) }));
}
const circle = (x, y, r) => [{ ty: 'el', p: fixed([x, y]), s: fixed([r * 2, r * 2]) }];
const ellipse = (x, y, rx, ry) => [
  { ty: 'el', p: fixed([x, y]), s: fixed([rx * 2, ry * 2]) },
];
const rect = (x, y, w, h, r = 0) => [
  { ty: 'rc', p: fixed([x + w / 2, y + h / 2]), s: fixed([w, h]), r: fixed(r) },
];

const groupTransform = {
  ty: 'tr',
  p: fixed([0, 0]),
  a: fixed([0, 0]),
  s: fixed([100, 100]),
  r: fixed(0),
  o: fixed(100),
};
const fill = (geometry, color, opacity = 100) => ({
  ty: 'gr',
  it: [...geometry, { ty: 'fl', c: fixed(rgba(color)), o: prop(opacity), r: 1 }, groupTransform],
});
/** draw: [startFrame, endFrame] makes the line draw itself on. */
const line = (geometry, color, width = 2.6, draw = null) => ({
  ty: 'gr',
  it: [
    ...geometry,
    ...(draw
      ? [{ ty: 'tm', s: fixed(0), e: anim([[draw[0], 0, 'inOut'], [draw[1], 100]]), o: fixed(0), m: 1 }]
      : []),
    { ty: 'st', c: fixed(rgba(color)), o: fixed(100), w: fixed(width), lc: 2, lj: 2 },
    groupTransform,
  ],
});

/**
 * origin is the point the layer scales and rotates around.
 * parent names another layer whose movement this one follows.
 */
const layer = (nm, shapes, { origin = [60, 60], p, s = [100, 100], r = 0, o = 100, parent } = {}) => ({
  nm,
  parent,
  ty: 4,
  ddd: 0,
  sr: 1,
  st: 0,
  bm: 0,
  ao: 0,
  ks: { a: fixed(origin), p: prop(p ?? origin), s: prop(s), r: prop(r), o: prop(o) },
  shapes,
});

/** Layers are listed front to back. */
function save(name, { w = 120, h = 120, frames, layers }) {
  const file = {
    v: '5.7.0',
    nm: name,
    fr: FPS,
    ip: 0,
    op: frames,
    w,
    h,
    ddd: 0,
    assets: [],
    layers: layers.map((l, idx) => ({
      ...l,
      ind: idx + 1,
      parent: l.parent && layers.findIndex((other) => other.nm === l.parent) + 1,
      ip: 0,
      op: frames,
    })),
  };
  writeFileSync(`${OUT}${name}.json`, JSON.stringify(file));
}

/* ---------- Reusable pieces ---------- */

const appear = (from, to = from + 24) => anim([[from, 0], [to, 100]]);
const pop = (from, to = from + 34) => anim([[from, [0, 0], 'back'], [to, [100, 100]]]);

/** Four-point sparkle that twinkles in and settles at `rest` percent. */
function sparkle(x, y, size, from, color = GOLD_LIGHT, rest = 70) {
  const c = size * 0.2;
  const d = `M${x} ${y - size} L${x + c} ${y - c} L${x + size} ${y} L${x + c} ${y + c} L${x} ${y + size} L${x - c} ${y + c} L${x - size} ${y} L${x - c} ${y - c} Z`;
  return layer('sparkle', [fill(path(d), color)], {
    origin: [x, y],
    s: anim([[from, [0, 0]], [from + 22, [125, 125], 'inOut'], [from + 48, [rest, rest]]]),
    r: anim([[from, -40], [from + 48, 0]]),
  });
}

/* ---------- Promise icons ---------- */

save('brush', {
  frames: 110,
  layers: [
    sparkle(30, 34, 11, 52),
    sparkle(46, 18, 6, 66),
    layer(
      'brush',
      [
        line(path('M53 53 C46 44 36 42 27 44 C28 56 33 67 44 73 Z'), GOLD_LIGHT, 2.8, [10, 46]),
        fill(path('M53 53 C46 44 36 42 27 44 C28 56 33 67 44 73 Z'), ROSE, appear(30, 60)),
        line(path('M53 53 L64 64 L55 84 L44 73 Z'), GOLD, 2.8, [4, 36]),
        fill(path('M53 53 L64 64 L55 84 L44 73 Z'), GOLD, 35),
        line(path('M60 74 L92 104'), GOLD, 7, [0, 28]),
      ],
      {
        origin: [92, 104],
        r: anim([[0, 10], [30, -9, 'inOut'], [58, 7, 'inOut'], [90, 0]]),
      }
    ),
  ],
});

save('lipstick', {
  frames: 110,
  layers: [
    sparkle(90, 34, 10, 56),
    layer('case', [
      line(rect(39, 66, 42, 36, 5), GOLD, 2.8, [0, 34]),
      line(path('M39 78 L81 78'), GOLD, 2.2, [20, 44]),
      fill(rect(39, 66, 42, 36, 5), '#2a241c'),
    ]),
    layer(
      'bullet',
      [
        line(rect(45, 52, 30, 26, 2), GOLD_LIGHT, 2.6),
        fill(rect(45, 52, 30, 26, 2), GOLD, 55),
        line(path('M49 52 L49 34 C49 25 58 19 71 17 L71 52 Z'), ROSE_LIGHT, 2.4),
        fill(path('M49 52 L49 34 C49 25 58 19 71 17 L71 52 Z'), ROSE),
      ],
      {
        origin: [60, 66],
        p: anim([[8, [60, 116]], [58, [60, 66]]]),
        o: anim([[8, 0], [18, 100]]),
      }
    ),
  ],
});

save('ringlight', {
  frames: 120,
  layers: [
    layer('ring', [line(circle(60, 52, 27), GOLD_LIGHT, 7, [0, 48])], { origin: [60, 52] }),
    layer('glow', [fill(circle(60, 52, 24), GOLD_LIGHT, 100)], {
      origin: [60, 52],
      o: anim([[36, 0], [52, 48, 'inOut'], [62, 12, 'inOut'], [80, 34]]),
      s: anim([[36, [60, 60]], [70, [100, 100]]]),
    }),
    layer('stand', [line(path('M60 82 L60 98 M44 106 L60 97 L76 106'), GOLD, 3, [16, 50])]),
    layer(
      'rays',
      [
        line(
          path('M60 8 L60 14 M26 18 L30 22 M94 18 L90 22 M12 52 L18 52 M108 52 L102 52 M26 86 L30 82 M94 86 L90 82'),
          GOLD,
          2.8
        ),
      ],
      {
        origin: [60, 52],
        s: anim([[40, [66, 66]], [76, [100, 100]]]),
        o: anim([[40, 0], [58, 100]]),
      }
    ),
  ],
});

save('cloche', {
  frames: 120,
  layers: [
    layer(
      'lid',
      [
        line(circle(60, 36, 4.5), GOLD_LIGHT, 2.6),
        line(path('M26 80 C26 56 41 42 60 42 C79 42 94 56 94 80 Z'), GOLD_LIGHT, 2.8, [0, 36]),
        fill(path('M26 80 C26 56 41 42 60 42 C79 42 94 56 94 80 Z'), '#2a241c'),
      ],
      {
        origin: [94, 80],
        r: anim([[36, 0, 'inOut'], [66, 24]]),
        p: anim([[36, [94, 80], 'inOut'], [66, [96, 72]]]),
      }
    ),
    sparkle(48, 68, 10, 58, MARIGOLD, 90),
    sparkle(34, 54, 6, 68, ROSE_LIGHT, 90),
    layer('plate', [line(path('M16 88 L104 88 M32 97 L88 97'), GOLD, 3, [6, 40])]),
  ],
});

/* ---------- Process steps ---------- */

save('drop', {
  frames: 110,
  layers: [
    layer(
      'drop',
      [
        line(path('M47 66 C48 73 53 77 59 78'), GOLD_LIGHT, 3, [48, 74]),
        line(path('M60 18 C60 18 34 46 34 64 C34 79 46 90 60 90 C74 90 86 79 86 64 C86 46 60 18 60 18 Z'), GOLD, 3.4),
        fill(path('M60 18 C60 18 34 46 34 64 C34 79 46 90 60 90 C74 90 86 79 86 64 C86 46 60 18 60 18 Z'), GOLD, 22),
      ],
      {
        origin: [60, 90],
        p: anim([[0, [60, 40], 'inOut'], [28, [60, 90]]]),
        o: anim([[0, 0], [12, 100]]),
        s: anim([[24, [100, 100]], [34, [114, 82]], [50, [95, 107], 'inOut'], [70, [100, 100]]]),
      }
    ),
    layer('ripple', [line(path('M34 102 C46 108 74 108 86 102'), GOLD, 2.8, [30, 60])]),
  ],
});

save('compact', {
  frames: 110,
  layers: [
    sparkle(88, 28, 11, 60, GOLD),
    layer('mirror', [line(circle(60, 40, 24), GOLD, 3.4, [0, 44]), fill(circle(60, 40, 24), GOLD, 16)], {
      origin: [60, 66],
      s: anim([[0, [100, 12]], [40, [100, 100]]]),
    }),
    layer('shine', [line(path('M48 44 L62 30 M56 50 L70 36'), GOLD, 2.8, [44, 72])]),
    layer('pan', [
      line(path('M36 72 C36 66 84 66 84 72 L82 92 C82 98 38 98 38 92 Z'), GOLD, 3.4, [6, 46]),
      fill(path('M36 72 C36 66 84 66 84 72 L82 92 C82 98 38 98 38 92 Z'), ROSE, anim([[30, 0], [64, 55]])),
    ]),
  ],
});

save('clock', {
  frames: 120,
  layers: [
    layer('hour', [line(path('M60 60 L60 42'), GOLD, 4)], {
      r: anim([[14, 0, 'inOut'], [92, 120]]),
    }),
    layer('minute', [line(path('M60 60 L60 32'), GOLD, 3)], {
      r: anim([[14, 0, 'inOut'], [92, 720]]),
    }),
    layer('hub', [fill(circle(60, 60, 4), GOLD)]),
    layer('face', [line(circle(60, 60, 38), GOLD, 3.4, [0, 40]), fill(circle(60, 60, 38), GOLD, 14)]),
    sparkle(98, 26, 10, 84, GOLD),
  ],
});

/* ---------- Chat bubble (WhatsApp handoff) ---------- */

save('chat', {
  frames: 150,
  layers: [
    ...[42, 60, 78].map((x, idx) =>
      layer(`dot ${idx}`, [fill(circle(x, 54, 5), '#ffffff')], {
        origin: [x, 54],
        p: anim([
          [40 + idx * 8, [x, 54], 'inOut'],
          [54 + idx * 8, [x, 45], 'inOut'],
          [68 + idx * 8, [x, 54], 'inOut'],
          [90 + idx * 8, [x, 54], 'inOut'],
          [104 + idx * 8, [x, 45], 'inOut'],
          [118 + idx * 8, [x, 54]],
        ]),
        s: pop(18 + idx * 5),
      })
    ),
    layer(
      'bubble',
      [
        fill(
          path('M60 16 C86 16 106 32 106 54 C106 76 86 92 60 92 C53 92 46 91 40 88 L18 98 L25 78 C18 71 14 63 14 54 C14 32 34 16 60 16 Z'),
          GREEN
        ),
      ],
      { origin: [22, 96], s: pop(0) }
    ),
  ],
});

/* ---------- Success: tick with a shower of petals ---------- */

const PETAL = 'M0 -13 C8 -6 8 6 0 13 C-8 6 -8 -6 0 -13 Z';
const PETAL_COLORS = [ROSE, MARIGOLD, ROSE_LIGHT, GOLD];

save('success', {
  w: 240,
  h: 240,
  frames: 130,
  layers: [
    layer('tick', [line(path('M92 122 L112 142 L150 100'), '#ffffff', 9, [26, 54])], { origin: [120, 120] }),
    layer('disc', [fill(circle(120, 120, 48), '#9a7c52')], { origin: [120, 120], s: pop(4, 38) }),
    layer('halo', [line(circle(120, 120, 60), GOLD, 2, [22, 72])], { origin: [120, 120], r: -90 }),
    ...Array.from({ length: 14 }, (_, k) => {
      const angle = (k / 14) * Math.PI * 2;
      const near = 78 + (k % 2) * 8;
      const far = 96 + (k % 3) * 8;
      const at = (r, drop = 0) => [
        +(120 + Math.cos(angle) * r).toFixed(1),
        +(120 + Math.sin(angle) * r + drop).toFixed(1),
      ];
      const turn = (angle * 180) / Math.PI + 90;
      return layer('petal', [fill(path(PETAL), PETAL_COLORS[k % 4])], {
        origin: [0, 0],
        p: anim([[20, [120, 120]], [70, at(far), 'inOut'], [125, at(near, 4)]]),
        r: anim([[20, turn - 120], [80, turn]]),
        s: anim([[20, [0, 0]], [56, [90, 90]], [125, [72, 72]]]),
      });
    }),
  ],
});

/* ---------- Falling petals (hero overlay, seamless loop) ---------- */

{
  const frames = 720;
  const [w, h] = [1200, 800];
  // Fixed spread, weighted to the right so the headline stays clear.
  const spread = [0.04, 0.17, 0.33, 0.46, 0.55, 0.62, 0.69, 0.75, 0.81, 0.87, 0.92, 0.97];
  save('petals', {
    w,
    h,
    frames,
    layers: spread.map((x, k) => {
      const start = Math.round(((k * 0.381966) % 1) * frames);
      const sway = 45 + (k % 4) * 18;
      const size = 70 + (k % 5) * 26;
      const cx = x * w;
      const yAt = (f) => -40 + (h + 80) * f;
      const phase = start / frames;
      const wrap = Math.round((1 - phase) * frames);
      const xAt = (f) => cx + Math.sin(f * Math.PI * 4 + k) * sway;
      const spin = (k % 2 ? 1 : -1) * 360;
      const samples = Array.from({ length: 13 }, (_, n) => [(n / 12) * frames, n / 12 + phase]);
      // The petal leaves the bottom at `wrap` and restarts above the top.
      const keys = samples
        .filter(([t]) => Math.abs(t - wrap) > 2)
        .map(([t, f]) => [t, f >= 1 && t > wrap ? f - 1 : f, 'linear']);
      if (wrap > 2 && wrap < frames - 2) {
        keys.push([wrap - 1, 1, 'hold'], [wrap, 0, 'linear']);
      }
      keys.sort((a, b) => a[0] - b[0]);
      return layer('petal', [fill(path(PETAL), PETAL_COLORS[k % 3])], {
        origin: [0, 0],
        p: anim(keys.map(([t, f, e]) => [t, [+xAt(f).toFixed(1), +yAt(f).toFixed(1)], e])),
        r: anim(keys.map(([t, f, e]) => [t, +(f * spin + k * 40).toFixed(1), e])),
        s: [size * 0.7, size],
        o: 50 + (k % 3) * 14,
      });
    }),
  });
}

/* ---------- Lotus: opens one ring per chosen function (5 x 40 frames) ---------- */

{
  const base = [120, 168];
  const petal = 'M120 168 C92 140 92 92 120 58 C148 92 148 140 120 168 Z';
  const petalLayer = (nm, angle, scale, from, color, edge) =>
    layer(nm, [line(path(petal), edge, 1.8), fill(path(petal), color, 82)], {
      origin: base,
      r: anim([[from, 0], [from + 38, angle]]),
      s: anim([[from, [0, 0]], [from + 38, [scale, scale]]]),
      o: anim([[from, 0], [from + 8, 100]]),
    });
  save('lotus', {
    w: 240,
    h: 200,
    frames: 201,
    layers: [
      sparkle(120, 34, 12, 160, GOLD_LIGHT),
      sparkle(56, 48, 8, 166, GOLD_LIGHT),
      sparkle(186, 52, 8, 150, GOLD_LIGHT),
      petalLayer('centre', 0, 92, 1, ROSE_LIGHT, GOLD_LIGHT),
      petalLayer('inner left', -26, 92, 41, ROSE, GOLD_LIGHT),
      petalLayer('inner right', 26, 92, 41, ROSE, GOLD_LIGHT),
      petalLayer('mid left', -50, 88, 81, '#a94459', GOLD),
      petalLayer('mid right', 50, 88, 81, '#a94459', GOLD),
      petalLayer('outer left', -74, 84, 121, '#8a3549', GOLD),
      petalLayer('outer right', 74, 84, 121, '#8a3549', GOLD),
      layer('water', [line(path('M40 182 C80 192 160 192 200 182'), GOLD, 2.4)], { origin: base }),
    ],
  });
}

/* ---------- Event crew and entertainers (seamless idle loops, 240 x 240) ---------- */

const CREAM = '#f7ead6';
const TAN = '#e6bd8f';
const BROWN = '#8b5638';
const BROWN_DARK = '#643a26';
const INK = '#1d1518';
const TEAL = '#3f9c93';
const RED = '#d2404f';
const LOOP = 180;

const act = (name, layers) => save(name, { w: 240, h: 240, frames: LOOP + 1, layers });
/** Swings a -> b -> a, `times` per loop. */
const swing = (a, b, times = 1) => {
  const half = LOOP / (times * 2);
  return anim(
    Array.from({ length: times * 2 + 1 }, (_, k) => [k * half, k % 2 ? b : a, 'inOut'])
  );
};
const spin = (turns = 1) => anim([[0, 0, 'linear'], [LOOP, 360 * turns]]);
const blink = anim([
  [0, [100, 100]], [84, [100, 100], 'inOut'], [89, [100, 8], 'inOut'], [95, [100, 100]], [LOOP, [100, 100]],
]);
const twinkle = (x, y, size, times, color = GOLD_LIGHT) =>
  layer(`twinkle ${x}`, sparkle(x, y, size, 0, color).shapes, {
    origin: [x, y],
    s: swing([35, 35], [100, 100], times),
  });
const eyes = (x1, x2, y, r = 6) =>
  layer('eyes', [
    fill(circle(x1 + 2, y - 2, r * 0.32), '#ffffff'),
    fill(circle(x2 + 2, y - 2, r * 0.32), '#ffffff'),
    fill(circle(x1, y, r), INK),
    fill(circle(x2, y, r), INK),
  ], { origin: [(x1 + x2) / 2, y], s: blink, parent: 'head' });
const bowTie = (y, color) => [
  fill(circle(120, y, 7), GOLD_LIGHT),
  fill(path(`M120 ${y} L90 ${y - 16} L90 ${y + 16} Z M120 ${y} L150 ${y - 16} L150 ${y + 16} Z`), color),
];

act('monkey', [
  layer('turban', [
    fill(circle(120, 48, 7), GOLD_LIGHT),
    line(path('M76 72 C96 48 118 46 134 58 M104 74 C124 56 146 54 160 66'), GOLD_LIGHT, 3),
    fill(path('M66 80 C62 44 92 26 120 26 C148 26 178 44 174 80 C142 66 98 66 66 80 Z'), ROSE),
    fill(path('M120 30 C108 18 112 6 122 0 C130 10 130 20 120 30 Z'), MARIGOLD),
  ], { parent: 'head' }),
  eyes(98, 142, 100, 7.5),
  layer('muzzle', [
    fill(path('M112 124 L128 124 L120 131 Z'), BROWN_DARK),
    line(path('M96 138 C106 154 134 154 144 138'), BROWN_DARK, 4),
    fill(ellipse(120, 136, 38, 27), CREAM),
  ], { parent: 'head' }),
  layer('head', [
    fill([...circle(99, 102, 23), ...circle(141, 102, 23)], TAN),
    fill(circle(120, 108, 57), BROWN),
  ], { origin: [120, 165], r: swing(-5, 5) }),
  layer('ear left', [fill(circle(62, 106, 12), TAN), fill(circle(62, 106, 22), BROWN)], {
    origin: [76, 106], r: swing(-10, 12, 3), parent: 'head',
  }),
  layer('ear right', [fill(circle(178, 106, 12), TAN), fill(circle(178, 106, 22), BROWN)], {
    origin: [164, 106], r: swing(10, -12, 3), parent: 'head',
  }),
  layer('tie', bowTie(178, GOLD)),
  layer('arm', [
    fill(circle(206, 126, 14), TAN),
    line(path('M160 202 C188 196 202 168 206 132'), BROWN, 20),
  ], { origin: [164, 202], r: swing(-8, 16, 3) }),
  layer('body', [fill(path('M66 240 C66 194 90 172 120 172 C150 172 174 194 174 240 Z'), '#7d2f42')]),
]);

act('joker', [
  layer('hat', [
    fill(circle(150, 16, 9), CREAM),
    fill(path('M112 66 L150 18 L166 74 C148 62 128 60 112 66 Z'), TEAL),
  ], { origin: [140, 68], r: swing(-6, 8, 2), parent: 'head' }),
  layer('nose', [fill(circle(117, 107, 4), '#f29aa3'), fill(circle(120, 111, 14), RED)], {
    origin: [120, 111], s: swing([94, 94], [112, 112], 3), parent: 'head',
  }),
  eyes(97, 143, 94, 7),
  layer('face paint', [
    line(path('M88 130 C100 158 140 158 152 130'), RED, 9),
    fill(circle(80, 122, 9), ROSE_LIGHT),
    fill(circle(160, 122, 9), ROSE_LIGHT),
  ], { parent: 'head' }),
  layer('head', [fill(circle(120, 108, 54), CREAM)], { origin: [120, 165], r: swing(6, -6) }),
  layer('hair', [
    fill([...circle(62, 84, 22), ...circle(52, 112, 23), ...circle(66, 138, 19)], MARIGOLD),
    fill([...circle(178, 84, 22), ...circle(188, 112, 23), ...circle(174, 138, 19)], MARIGOLD),
  ], { origin: [120, 110], s: swing([97, 100], [103, 100], 2), parent: 'head' }),
  layer('collar', [
    fill([64, 92, 120, 148, 176].flatMap((x) => circle(x, 184, 19)), ROSE),
  ]),
  layer('body', [
    fill([...circle(120, 212, 7), ...circle(120, 234, 7)], RED),
    fill(path('M62 240 C62 200 88 180 120 180 C152 180 178 200 178 240 Z'), TEAL),
  ]),
]);

act('magician', [
  twinkle(48, 60, 14, 2), twinkle(196, 48, 11, 3, ROSE_LIGHT), twinkle(178, 92, 8, 2, MARIGOLD),
  layer('hat front', [
    fill(rect(70, 184, 100, 14), ROSE),
    fill(path('M66 140 L174 140 L164 216 C144 224 96 224 76 216 Z'), '#5a4152'),
    line(ellipse(120, 140, 74, 16), GOLD, 3),
  ]),
  layer('rabbit face', [
    fill(path('M114 110 L126 110 L120 117 Z'), ROSE),
    line(path('M120 117 L120 122 M110 124 C114 129 126 129 130 124'), ROSE, 2.5),
    fill([...circle(104, 100, 5), ...circle(136, 100, 5)], INK),
  ], { parent: 'rabbit' }),
  layer('rabbit', [
    fill(circle(120, 112, 34), CREAM),
    fill(ellipse(104, 58, 5, 21), ROSE_LIGHT), fill(ellipse(136, 58, 5, 21), ROSE_LIGHT),
    fill(ellipse(104, 60, 11, 32), CREAM), fill(ellipse(136, 60, 11, 32), CREAM),
    fill(rect(92, 116, 56, 36, 10), CREAM),
  ], { origin: [120, 140], p: swing([120, 158], [120, 134], 2) }),
  layer('hat back', [fill(ellipse(120, 140, 74, 16), '#150f13')]),
]);

act('mascot', [
  eyes(98, 142, 92, 7),
  layer('snout', [
    fill(ellipse(120, 108, 10, 7), INK),
    line(path('M120 114 L120 122 M104 122 C110 132 130 132 136 122'), INK, 3),
    fill(ellipse(120, 117, 29, 22), CREAM),
  ], { parent: 'head' }),
  layer('head', [fill(circle(120, 98, 52), MARIGOLD)], { origin: [120, 150], r: swing(-7, 7, 2) }),
  layer('ears', [
    fill([...circle(78, 58, 11), ...circle(162, 58, 11)], CREAM),
    fill([...circle(78, 58, 21), ...circle(162, 58, 21)], '#cf862a'),
  ], { parent: 'head' }),
  layer('heart', [fill(path('M120 218 C84 194 100 172 120 188 C140 172 156 194 120 218 Z'), RED)], {
    origin: [120, 196], s: swing([92, 92], [110, 110], 3),
  }),
  layer('wave', [line(path('M168 188 C194 182 204 160 206 138'), MARIGOLD, 26)], {
    origin: [168, 188], r: swing(-12, 14, 3),
  }),
  layer('body', [
    line(path('M74 188 C52 194 44 206 42 220'), MARIGOLD, 26),
    fill(path('M64 240 C60 186 86 154 120 154 C154 154 180 186 176 240 Z'), MARIGOLD),
  ]),
]);

act('balloons', [
  ...[
    ['a', 120, 70, 34, ROSE, 0], ['b', 70, 98, 29, MARIGOLD, 1], ['c', 170, 98, 29, TEAL, 1],
  ].map(([nm, x, y, rad, color, flip]) =>
    layer(`balloon ${nm}`, [
      line(path(`M${x - rad * 0.45} ${y - 4} C${x - rad * 0.45} ${y - rad * 0.55} ${x - rad * 0.2} ${y - rad * 0.8} ${x} ${y - rad * 0.8}`), '#ffffff', 3),
      fill(ellipse(x, y, rad, rad * 1.2), color),
      fill(path(`M${x} ${y + rad * 1.1} L${x - 7} ${y + rad * 1.42} L${x + 7} ${y + rad * 1.42} Z`), color),
      line(path(`M${x} ${y + rad * 1.4} C${x} 170 120 176 120 206`), GOLD, 2),
    ], { origin: [120, 210], r: flip ? swing(5, -5) : swing(-6, 6) })
  ),
  layer('knot', [
    fill(path('M120 206 L98 194 L98 218 Z M120 206 L142 194 L142 218 Z'), GOLD_LIGHT),
    line(path('M120 206 L108 234 M120 206 L132 234'), GOLD_LIGHT, 3),
  ]),
]);

act('dhol', [
  layer('stick left', [fill(circle(44, 92, 8), GOLD_LIGHT), line(path('M44 92 L20 32'), GOLD_LIGHT, 7)], {
    origin: [20, 32], r: swing(16, -10, 6),
  }),
  layer('stick right', [fill(circle(196, 92, 8), GOLD_LIGHT), line(path('M196 92 L220 32'), GOLD_LIGHT, 7)], {
    origin: [220, 32], r: swing(10, -16, 6),
  }),
  layer('drum', [
    fill(ellipse(48, 142, 17, 45), CREAM), fill(ellipse(192, 142, 17, 45), CREAM),
    line(ellipse(48, 142, 17, 45), GOLD, 5), line(ellipse(192, 142, 17, 45), GOLD, 5),
    line(path('M62 110 L88 188 L106 92 L126 196 L144 94 L162 188 L178 112'), GOLD_LIGHT, 3.5),
    fill(path('M48 97 C90 76 150 76 192 97 L192 187 C150 208 90 208 48 187 Z'), ROSE),
  ], { origin: [120, 142], s: swing([100, 100], [103, 97], 6) }),
  layer('tassels', [
    line(path('M96 200 L92 228 M120 204 L120 234 M144 200 L148 228'), MARIGOLD, 7),
  ], { origin: [120, 200], r: swing(-7, 7, 3) }),
]);

act('dj', [
  layer('arm', [
    fill(circle(196, 62, 11), GOLD_LIGHT),
    line(path('M196 62 L190 130 L160 154'), GOLD_LIGHT, 6),
  ], { origin: [196, 62], r: swing(-2, 5, 2) }),
  layer('label', [
    fill(circle(104, 126, 5), INK), fill(path('M104 126 L104 100 C120 100 130 112 130 126 Z'), MARIGOLD),
    fill(circle(104, 126, 26), ROSE),
  ], { origin: [104, 126], r: spin(2) }),
  layer('record', [
    line(path('M52 126 C52 98 76 74 104 74 M156 126 C156 154 132 178 104 178'), '#75636c', 3),
    line(circle(104, 126, 40), '#4a3b43', 2), fill(circle(104, 126, 64), INK),
  ], { origin: [104, 126], r: spin(2) }),
  layer('deck', [
    line(path('M184 172 L184 200'), GOLD, 4), fill(circle(184, 186, 7), GOLD_LIGHT),
    fill(rect(24, 42, 192, 172, 18), '#57343f'),
  ]),
]);

act('mic', [
  ...[0, 1].map((k) =>
    layer(`wave ${k}`, [
      line(path(`M${62 - k * 20} ${62 - k * 10} C${46 - k * 20} 84 ${46 - k * 20} 108 ${62 - k * 20} ${130 + k * 10} M${178 + k * 20} ${62 - k * 10} C${194 + k * 20} 84 ${194 + k * 20} 108 ${178 + k * 20} ${130 + k * 10}`), k ? ROSE : MARIGOLD, 6),
    ], { origin: [120, 96], o: swing(k ? 15 : 100, k ? 100 : 25, 3) })
  ),
  layer('mic', [
    line(path('M88 74 L152 74 M86 94 L154 94 M94 54 L146 54 M104 38 L104 124 M120 34 L120 128 M136 38 L136 124'), GOLD, 2.5),
    fill(rect(84, 30, 72, 102, 36), '#f0d9b4'),
    fill(rect(80, 124, 80, 15, 7), GOLD),
    fill(path('M96 139 L144 139 L134 222 C130 230 110 230 106 222 Z'), '#7d2f42'),
  ], { origin: [120, 220], r: swing(-7, 7, 2) }),
]);

act('camera', [
  layer('flash', [
    fill(path('M178 6 L184 28 L206 22 L192 40 L210 54 L187 55 L184 78 L172 58 L152 68 L162 48 L146 34 L168 32 Z'), '#fff3d6'),
  ], {
    origin: [178, 42],
    s: anim([[0, [0, 0], 'hold'], [80, [0, 0]], [92, [115, 115]], [120, [0, 0], 'hold'], [LOOP, [0, 0]]]),
  }),
  layer('lens', [
    fill(circle(106, 122, 8), '#ffffff', 80), fill(circle(120, 136, 24), TEAL),
    fill(circle(120, 136, 36), INK), fill(circle(120, 136, 45), GOLD_LIGHT),
  ], { origin: [120, 136], s: anim([[0, [100, 100]], [62, [100, 100], 'inOut'], [80, [90, 90]], [110, [100, 100]], [LOOP, [100, 100]]]) }),
  layer('body', [
    fill(rect(48, 88, 24, 10, 5), GOLD_LIGHT),
    fill(rect(28, 74, 184, 124, 20), ROSE),
    fill(path('M84 76 L96 52 L144 52 L156 76 Z'), '#7d2f42'),
    fill(rect(164, 60, 30, 18, 5), GOLD),
  ]),
]);

act('diya', [
  layer('flame', [
    fill(path('M120 112 C108 104 108 90 120 74 C132 90 132 104 120 112 Z'), '#fff3d6'),
    fill(path('M120 118 C94 106 96 74 120 42 C144 74 146 106 120 118 Z'), MARIGOLD),
  ], { origin: [120, 118], s: swing([100, 94], [92, 110], 5), r: swing(-4, 4, 3) }),
  layer('glow', [fill(circle(120, 90, 62), MARIGOLD, 16)], { origin: [120, 90], s: swing([88, 88], [112, 112], 5) }),
  layer('lamp', [
    line(path('M78 132 C98 146 142 146 162 132'), GOLD_LIGHT, 4),
    fill(path('M62 122 C90 130 150 130 178 122 C172 156 148 168 120 168 C92 168 68 156 62 122 Z'), ROSE),
  ]),
  layer('flowers', [
    fill([46, 74, 166, 194].flatMap((x) => circle(x, 172, 13)), MARIGOLD),
    fill([60, 180].flatMap((x) => circle(x, 162, 11)), ROSE_LIGHT),
  ], { origin: [120, 172], s: swing([100, 96], [100, 106], 2) }),
  layer('thali', [
    line(path('M22 184 L218 184'), GOLD_LIGHT, 5),
    fill(path('M22 184 L218 184 C204 214 164 220 120 220 C76 220 36 214 22 184 Z'), GOLD),
  ]),
]);

act('bell', [
  layer('rings', [
    line(path('M46 84 C38 100 36 116 40 132 M194 84 C202 100 204 116 200 132'), MARIGOLD, 6),
  ], { origin: [120, 120], o: anim([[0, 0], [16, 100], [70, 0], [96, 0], [112, 100], [166, 0], [LOOP, 0]]) }),
  layer('button', [fill(rect(108, 44, 24, 28, 7), ROSE)], {
    origin: [120, 72], p: anim([[0, [120, 72]], [8, [120, 82]], [24, [120, 72]], [96, [120, 72]], [104, [120, 82]], [120, [120, 72]], [LOOP, [120, 72]]]),
  }),
  layer('dome', [
    line(path('M76 136 C78 112 92 98 108 94'), '#fff3d6', 6),
    fill(path('M54 160 C54 104 84 76 120 76 C156 76 186 104 186 160 Z'), GOLD_LIGHT),
  ], { origin: [120, 160], r: anim([[8, 0], [14, -4, 'inOut'], [22, 4, 'inOut'], [32, -2, 'inOut'], [44, 0], [104, 0], [110, -4, 'inOut'], [118, 4, 'inOut'], [128, -2, 'inOut'], [140, 0], [LOOP, 0]]) }),
  layer('base', [fill(rect(38, 164, 164, 18, 9), GOLD), fill(rect(22, 188, 196, 26, 8), '#7d2f42')]),
]);

act('tray', [
  layer('drinks', [
    ...[76, 120, 164].flatMap((x, k) => [
      fill(circle(x + 11, 74, 8), k === 1 ? MARIGOLD : ROSE),
      fill(path(`M${x - 17} 88 L${x + 17} 88 C${x + 17} 112 ${x + 8} 120 ${x} 120 C${x - 8} 120 ${x - 17} 112 ${x - 17} 88 Z`), [ROSE_LIGHT, TEAL, MARIGOLD][k]),
      line(path(`M${x - 18} 74 C${x - 19} 108 ${x - 10} 120 ${x} 120 C${x + 10} 120 ${x + 19} 108 ${x + 18} 74 M${x} 120 L${x} 146 M${x - 13} 147 L${x + 13} 147`), CREAM, 4),
    ]),
  ], { parent: 'tray' }),
  layer('tray', [fill(rect(28, 150, 184, 13, 6), GOLD_LIGHT), fill(rect(54, 163, 132, 8, 4), GOLD)], {
    origin: [120, 170], r: swing(-4, 4, 2),
  }),
  layer('hand', [
    fill(path('M84 178 C96 170 144 170 156 178 C156 194 140 202 134 206 L106 206 C100 202 84 194 84 178 Z'), TAN),
    fill(rect(98, 204, 44, 14, 5), CREAM), fill(rect(94, 216, 52, 24, 4), '#33262f'),
  ]),
]);

console.log('Lottie files written to src/assets/lottie');
