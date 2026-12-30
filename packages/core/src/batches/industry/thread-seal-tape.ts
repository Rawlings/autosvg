// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'thread-seal-tape': 'industry',
  'solder-reel': 'industry',
  'copper-coil': 'industry',
  'flexible-hose': 'industry',
  'braided-connector': 'industry',
  'drain-stopper': 'industry',
  'sink-strainer': 'industry',
  'floor-drain': 'industry',
  'shower-drain': 'industry',
  'cartridge-valve': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'thread-seal-tape': (p) => [round(10, 12, 7.5, p), round(10, 12, 3.5, p), path('M10 19.5L21.5 19.5L21.5 15.5')],
  'solder-reel': (p) => [
    rect(2.5, 3.5, 13, 3, R(1.5, p, 1.5)),
    rect(2.5, 17.5, 13, 3, R(1.5, p, 1.5)),
    path('M4.5 6.5L4.5 17.5M13.5 6.5L13.5 17.5'),
    path('M4.5 11L13.5 9.5M4.5 15L13.5 13.5'),
    path('M13.5 9.5C17.5 9.5 16 17 19 17S22 13.5 20 13.5S18.5 17 21.5 21'),
  ],
  'copper-coil': () => [
    path(
      'M10.5 13A1.5 1.5 0 0 1 13.5 13A3 3 0 0 1 7.5 13A4.5 4.5 0 0 1 16.5 13A6 6 0 0 1 4.5 13A7.5 7.5 0 0 1 12 5.5L20 5.5',
    ),
  ],
  'flexible-hose': (p) => [
    rect(2.5, 8.5, 3.5, 7, R(1, p, 1.75)),
    rect(18, 8.5, 3.5, 7, R(1, p, 1.75)),
    path('M6 10C7 8.5 8 8.5 9 10S11 11.5 12 10S14 8.5 15 10S17 11.5 18 10'),
    path('M6 14C7 12.5 8 12.5 9 14S11 15.5 12 14S14 12.5 15 14S17 15.5 18 14'),
  ],
  'braided-connector': (p) => [
    rect(2.5, 7.5, 3.5, 9, R(1, p, 1.75)),
    rect(18, 7.5, 3.5, 9, R(1, p, 1.75)),
    path('M6 9L18 9'),
    path('M6 15L18 15'),
    path('M7.5 9L11.5 15L15.5 9'),
    path('M7.5 15L11.5 9L15.5 15'),
  ],
  'drain-stopper': (p) => [
    poly(
      [
        [3.5, 13],
        [17.5, 13],
        [15.5, 20.5],
        [5.5, 20.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(10.5, 10.5, 2.5, p),
    round(15, 9, 1, p),
    round(17.5, 6.5, 1, p),
    round(19.5, 3.5, 1, p),
  ],
  'sink-strainer': (p) => [
    rect(2.5, 9, 19, 3, R(1.5, p, 1.5)),
    path('M5 12c0 5 3 9 7 9s7-4 7-9'),
    path('M12 9L12 6'),
    round(12, 4.5, 1.5, p),
    dot(8.5, 14.5),
    dot(12, 14.5),
    dot(15.5, 14.5),
    dot(10, 17.5),
    dot(14, 17.5),
  ],
  'floor-drain': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    path('M9 8L9 16'),
    path('M12 8L12 16'),
    path('M15 8L15 16'),
    dot(6, 6),
    dot(18, 6),
    dot(6, 18),
    dot(18, 18),
  ],
  'shower-drain': (p) => [
    poly(
      [
        [5.5, 13],
        [21.5, 13],
        [18.5, 20.5],
        [2.5, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9.5 15L8 18.5'),
    path('M13.5 15L12 18.5'),
    path('M17.5 15L16 18.5'),
    path('M8 3C8 3 6 5.5 6 7A2 2 0 0 0 10 7C10 5.5 8 3 8 3Z'),
    path('M16 4.5C16 4.5 14 7 14 8.5A2 2 0 0 0 18 8.5C18 7 16 4.5 16 4.5Z'),
  ],
  'cartridge-valve': (p) => [
    pline(
      [
        [10, 6],
        [10, 2.5],
        [14, 2.5],
        [14, 6],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M12 2.5L12 4.5'),
    rect(6.5, 6, 11, 3, R(1.5, p, 1.5)),
    path('M8.5 9L8.5 11M15.5 9L15.5 11'),
    rect(6.5, 11, 11, 3, R(1.5, p, 1.5)),
    pline(
      [
        [8.5, 14],
        [8.5, 21.5],
        [15.5, 21.5],
        [15.5, 14],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    rect(10.5, 16, 3, 3.5, R(1, p, 1.5)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'thread-seal-tape': P(3, ['swing'], swing([0, 1], [10, 12], 15)),
  'solder-reel': P(5, ['swing'], swing(4, [13.5, 9.5], 8)),
  'copper-coil': P(1, ['swing'], swing(ALL, [12.25, 12.25], 10)),
  'flexible-hose': P(4, ['boil'], rattle(ALL, [12, 12], 0.8)),
  'braided-connector': P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'drain-stopper': P(5, ['lift'], lift(ALL, [12.22, 11.5], 1)),
  'sink-strainer': P(9, ['lift'], lift(ALL, [12, 21], 1)),
  'floor-drain': P(8, ['press'], press([1, 2, 3], [12, 12], 1)),
  'shower-drain': P(6, ['stagger'], ...stagger([4, 5], { x: 0, y: 1.2 })),
  'cartridge-valve': P(7, ['lift'], lift([0, 1], [12, 4.25], 1)),
}
