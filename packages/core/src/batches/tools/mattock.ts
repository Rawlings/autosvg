// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  mattock: 'tools',
  'digging-bar': 'tools',
  'hand-tamper': 'tools',
  'drywall-lift': 'tools',
  'drywall-knife': 'tools',
  'joint-knife': 'tools',
  'sanding-block': 'tools',
  'pole-sander': 'tools',
  'glass-suction-lifter': 'tools',
  'mixing-paddle': 'tools',
}

export const recipes: Record<string, Recipe> = {
  mattock: (p) => [
    path('M10.5 6C7 6 4 8 2.5 12C5 9.8 7.5 9 10.5 9Z'),
    poly(
      [
        [13.5, 6.5],
        [17, 6.5],
        [17, 3.5],
        [21.5, 3.5],
        [21.5, 12],
        [17, 12],
        [17, 9],
        [13.5, 9],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(10.5, 5, 3, 16.5, R(1.5, p, 1.5)),
  ],
  'digging-bar': (p) => [
    poly(
      [
        [14.15, 2.77],
        [19.35, 5.77],
        [17.85, 8.37],
        [16.55, 7.62],
        [11.3, 16.71],
        [10.6, 20.93],
        [5.4, 17.93],
        [8.7, 15.21],
        [13.95, 6.12],
        [12.65, 5.37],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M2.5 21L21.5 21'),
    path('M12 21L13.5 18M4 21L2.5 18'),
  ],
  'hand-tamper': (p) => [
    path('M7 13.5L20 13.5L17 17L4 17Z'),
    path('M4 17L4 20.5L17 20.5L20 17L20 13.5'),
    path('M12 15L12 5.5'),
    rect(7.5, 2.5, 9, 3, R(1.5, p, 1.5)),
    path('M5.5 11L3 9M18.5 11L21 9'),
  ],
  'drywall-lift': (p) => [
    path('M2.5 7.5L19 2.5L21.5 5L5 10Z'),
    path('M7.5 9.3L12 12.5L16.96 6.38'),
    path('M5 21L12 19L19 21M12 12.5L12 19'),
    round(17, 14.5, 2.5, p),
    path('M12 14.5L14.5 14.5'),
  ],
  'drywall-knife': (p) => [
    poly(
      [
        [2.5, 3.5],
        [21.5, 3.5],
        [18.5, 10.5],
        [5.5, 10.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 10.5L12 13'),
    rect(9.5, 13, 5, 8.5, R(2.5, p, 2.5)),
    path('M6 6.5L18 6.5'),
  ],
  'joint-knife': (p) => [
    poly(
      [
        [8, 2.5],
        [16, 2.5],
        [14, 10],
        [10, 10],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 10L12 13'),
    rect(9.5, 13, 5, 8.5, R(2, p, 2.5)),
  ],
  'sanding-block': (p) => [
    rect(5.5, 4.5, 13, 7, R(2.5, p, 3.5)),
    pline(
      [
        [5.5, 8.5],
        [2.5, 8.5],
        [2.5, 16.5],
        [21.5, 16.5],
        [21.5, 8.5],
        [18.5, 8.5],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    dot(7, 14),
    dot(12, 14),
    dot(17, 14),
    path('M3.5 20.5L13 20.5M16.5 20.5L19.5 20.5'),
  ],
  'pole-sander': (p) => [
    rect(4, 17.5, 14, 4, R(1.5, p, 2)),
    path('M4 19.5L18 19.5'),
    round(11, 16, 1.5, p),
    path('M11.83 14.75L20.5 3'),
  ],
  'glass-suction-lifter': (p) => [
    path('M3 16C3 13 4.6 11 6.8 11S10.5 13 10.5 16Z'),
    path('M13.5 16C13.5 13 15 11 17.2 11S21 13 21 16Z'),
    pline(
      [
        [7, 11],
        [7, 5.5],
        [17, 5.5],
        [17, 11],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M4.5 12L2.5 8.5M19.5 12L21.5 8.5'),
    rect(2.5, 16, 19, 3, R(0.5, p, 1.5)),
  ],
  'mixing-paddle': (p) => [
    poly(
      [
        [10, 3.5],
        [11, 2.5],
        [13, 2.5],
        [14, 3.5],
        [14, 6.5],
        [10, 6.5],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
    path('M12 6.5L12 15.5'),
    path('M5 15.5C5 13.8 8.1 13 12 13S19 13.8 19 15.5S15.9 18 12 18S5 17.2 5 15.5Z'),
    path('M5 15.5L5 19C5 20.7 8.1 21.5 12 21.5S19 20.7 19 19L19 15.5'),
    path('M8.5 17.8L9.98 21.42M14 18L15.5 21.2'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  mattock: P(3, ['swing'], swing(ALL, [12, 21.5], 8)),
  'digging-bar': P(3, ['press'], press(0, [5.77, 20.64], 1.2)),
  'hand-tamper': P(5, ['press'], press([0, 1, 2, 3], [12, 20.5], 1.2)),
  'drywall-lift': P(5, ['lift'], lift([0, 1], [12, 7.5], 1)),
  'drywall-knife': P(4, ['swing'], swing(ALL, [12, 21.5], 6)),
  'joint-knife': P(3, ['swing'], swing(ALL, [12, 21.5], 6)),
  'sanding-block': P(6, ['rattle'], rattle([0, 1, 2, 3, 4], [12, 10.5], 1.2)),
  'pole-sander': P(4, ['rattle'], rattle(ALL, [12.25, 21.5], 1)),
  'glass-suction-lifter': P(5, ['lift'], lift([0, 1, 2, 3], [12, 16], 1.2)),
  'mixing-paddle': P(5, ['swing'], swing(ALL, [12, 2.5], 4)),
}
