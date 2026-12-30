// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, pulse, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'op-amp': 'computing',
  'logic-gate': 'computing',
  'and-gate': 'computing',
  'or-gate': 'computing',
  'not-gate': 'computing',
  'electrolytic-capacitor': 'computing',
  'ceramic-capacitor': 'computing',
  'coin-cell-battery': 'computing',
  'solder-spool': 'computing',
  'solder-sucker': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'op-amp': (p) => [
    poly(
      [
        [5.5, 3.5],
        [19.5, 12],
        [5.5, 20.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M2.5 8h3M2.5 16h3'),
    path('M18.56 12L21.5 12'),
    path('M8 9.25h3M9.5 7.75v3'),
    path('M8 15L11 15'),
  ],
  'logic-gate': () => [
    path('M7.5 5c5 0 10 2.5 13 7-3 4.5-8 7-13 7 2.5-4.5 2.5-9.5 0-14z'),
    path('M4 5c2.5 4.5 2.5 9.5 0 14'),
  ],
  'and-gate': () => [
    path('M6 4.5h5.5c4.2 0 7.5 3.4 7.5 7.5s-3.3 7.5-7.5 7.5H6z'),
    path('M2.5 8.5H6M2.5 15.5H6'),
    path('M19 12L21.5 12'),
  ],
  'or-gate': () => [
    path('M5.5 4.5c5.5 0 10.5 2.5 13.5 7.5-3 5-8 7.5-13.5 7.5 3-4.5 3-10.5 0-15z'),
    path('M2.5 8.5L7.31 8.5M2.5 15.5L7.31 15.5'),
    path('M19 12L21.5 12'),
  ],
  'not-gate': (p) => [
    poly(
      [
        [6, 5],
        [16, 12],
        [6, 19],
      ],
      [1, 1, 1],
      p,
    ),
    round(18, 12, 2, p),
    path('M2.5 12L6 12'),
    path('M20 12L21.5 12'),
  ],
  'electrolytic-capacitor': () => [
    path('M5 4.75c0-1.2 3.1-2.2 7-2.2s7 1 7 2.2-3.1 2.2-7 2.2-7-1-7-2.2z'),
    path('M5 4.75V16c0 1.2 3.1 2 7 2s7-.8 7-2V4.75'),
    path('M5 13c0 1.2 3.1 2 7 2s7-.8 7-2'),
    path('M13 7v8'),
    path('M15 10.5h2'),
    path('M9.5 17.88L9.5 21.5M14.5 18L14.5 20'),
  ],
  'ceramic-capacitor': (p) => [
    path('M12 3c4.7 0 8 2.7 8 6.5S16.7 16 12 16s-8-2.7-8-6.5S7.3 3 12 3z'),
    path('M7.5 9.5h3M13.5 9.5h3M10.5 7v5M13.5 7v5'),
    pline(
      [
        [9, 15.5],
        [9, 17],
        [7, 19],
        [7, 21.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [15, 15.5],
        [15, 17],
        [17, 19],
        [17, 21.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'coin-cell-battery': () => [
    path('M2.5 10c0-3 4.25-5.5 9.5-5.5s9.5 2.5 9.5 5.5-4.25 5.5-9.5 5.5S2.5 13 2.5 10z'),
    path('M2.5 10v4c0 3 4.25 5.5 9.5 5.5s9.5-2.5 9.5-5.5v-4'),
    path('M9.5 10h5M12 8.25v3.5'),
  ],
  'solder-spool': (p) => [
    rect(4, 3, 13, 3.5, R(1, p, 1.75)),
    rect(4, 17.5, 13, 3.5, R(1, p, 1.75)),
    path('M6.5 6.5v11M14.5 6.5v11'),
    path('M6.5 10L14.5 10'),
    path('M6.5 14L14.5 14'),
    path('M14.5 12c4 0 6 1.5 6 4.5v4'),
  ],
  'solder-sucker': (p) => [
    poly(
      [
        [12.06, 6.99],
        [17.01, 11.94],
        [9.59, 19.36],
        [4.64, 14.41],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M14.54 9.46L16.66 7.34'),
    poly(
      [
        [16.3, 3.45],
        [20.55, 7.7],
        [18.78, 9.46],
        [14.54, 5.22],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [5.52, 15.3],
        [8.7, 18.48],
        [4.46, 20.6],
        [3.4, 19.54],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [15.24, 13.71],
        [17.01, 15.47],
        [14.18, 18.3],
        [12.41, 16.54],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'op-amp': P(5, ['press'], pop([3, 4], [9.5, 11.38], 0.14)),
  'logic-gate': P(2, ['rattle'], rattle(ALL, [12.25, 12], 0.8)),
  'and-gate': P(3, ['press'], lift(1, [4.25, 12], 1)),
  'or-gate': P(3, ['press'], lift(1, [4.9, 12], 1)),
  'not-gate': P(4, ['pop'], pop(1, [17.75, 12], 0.25)),
  'electrolytic-capacitor': P(6, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'ceramic-capacitor': P(4, ['swing'], swing(ALL, [12, 21], 8)),
  'coin-cell-battery': P(3, ['pop'], pop(2, [12, 10], 0.2)),
  'solder-spool': P(6, ['swing'], swing(5, [14.5, 12], 8)),
  'solder-sucker': P(
    5,
    ['pump'],
    on([1, 2], pulse(1, { t: 0, w: 0.6, x: -1, y: 1 })),
    on(4, pulse(1, { t: 0.4, w: 0.55, x: -0.5, y: -0.5 })),
  ),
}
