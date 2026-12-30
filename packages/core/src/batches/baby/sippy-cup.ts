// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sippy-cup': 'baby',
  'baby-spoon': 'baby',
  'baby-bowl': 'baby',
  'booster-seat': 'baby',
  'baby-bib': 'baby',
  diaper: 'baby',
  'diaper-bag': 'baby',
  'changing-table': 'baby',
  'diaper-pail': 'baby',
  'wet-wipe-pack': 'baby',
}

export const recipes: Record<string, Recipe> = {
  'sippy-cup': (p) => [
    path('M6 9.5C6 5.5 18 5.5 18 9.5Z'),
    pline(
      [
        [12.5, 6.5],
        [13, 2.5],
        [16, 2.5],
        [15.5, 7],
      ],
      [0, 1, 1, 0],
      p,
    ),
    poly(
      [
        [7, 9.5],
        [17, 9.5],
        [15.5, 21.5],
        [8.5, 21.5],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M7.3 12C2.5 11.5 2.5 17.5 8 17.5'),
    path('M16.7 12C21.5 11.5 21.5 17.5 16 17.5'),
  ],
  'baby-spoon': (p) => [
    path(
      'M19.42 4.58C21.19 6.34 20.34 8.61 18.86 10.09S15.18 11.65 13.77 10.23S12.42 6.63 13.91 5.14S17.66 2.81 19.42 4.58Z',
    ),
    path('M13.77 10.23L11.29 12.71'),
    poly(
      [
        [9.53, 10.94],
        [13.06, 14.47],
        [5.99, 21.55],
        [2.45, 18.01],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    dot(6.5, 17.5),
  ],
  'baby-bowl': (p) => [
    path('M2.5 11L21.5 11C21.5 16 17.5 19.5 12 19.5S2.5 16 2.5 11Z'),
    path('M7.5 21.5L16.5 21.5'),
    path('M13 11L18.5 5'),
    round(19.5, 4, 1.5, p),
    dot(9.5, 14.5),
    dot(14.5, 14.5),
  ],
  'booster-seat': (p) => [
    rect(6.5, 2.5, 11, 11, R(3.5, p, 5.5)),
    path('M6.5 10L3 10L3 21.5L21 21.5L21 10L17.5 10'),
    pline(
      [
        [6.5, 13.5],
        [6.5, 17],
        [17.5, 17],
        [17.5, 13.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 13.5L12 17'),
  ],
  'baby-bib': (p) => [
    path(
      'M8.5 3C5 3 5 7.5 7 9.5C5 11 4 13 4 15.5C4 19 7.5 21.5 12 21.5S20 19 20 15.5C20 13 19 11 17 9.5C19 7.5 19 3 15.5 3C15.5 11 8.5 11 8.5 3Z',
    ),
    round(12, 15.5, 2.5, p),
  ],
  diaper: () => [
    path('M2.5 5L21.5 5L21.5 11C16.5 11.5 14.5 15 14.5 20L9.5 20C9.5 15 7.5 11.5 2.5 11Z'),
    path('M2.5 8.5L7 8.5'),
    path('M17 8.5L21.5 8.5'),
    path('M9.5 12C11 13 13 13 14.5 12'),
  ],
  'diaper-bag': (p) => [
    rect(2.5, 8, 14.5, 12.5, R(3, p, 6.25)),
    path('M6 8C6 2 13.5 2 13.5 8'),
    rect(5.5, 13, 8.5, 4.5, R(1.5, p, 2.25)),
    pline(
      [
        [17, 12],
        [21.5, 12],
        [21.5, 19],
        [16.68, 19],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    rect(18, 8.5, 2.5, 3.5, R(1, p, 1.25)),
  ],
  'changing-table': (p) => [
    path('M3 9L3 4.5C5.5 4.5 5 7 7.5 7L16.5 7C19 7 18.5 4.5 21 4.5L21 9Z'),
    path('M4.5 9L4.5 19.5'),
    path('M19.5 9L19.5 19.5'),
    path('M4.5 15.5L19.5 15.5'),
    rect(7, 12, 5, 3.5, R(1, p, 1.75)),
  ],
  'diaper-pail': (p) => [
    poly(
      [
        [6, 8.5],
        [18, 8.5],
        [17, 21.5],
        [7, 21.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 8.5C8 0.5 16 0.5 16 8.5'),
    path('M10 5.5L14 5.5'),
    path('M8.5 12.5L15.5 12.5L15.5 14C13.5 14.3 13 15.5 13 17.5L11 17.5C11 15.5 10.5 14.3 8.5 14Z'),
  ],
  'wet-wipe-pack': (p) => [
    rect(2.5, 9.5, 19, 12, R(3.5, p, 6)),
    rect(7, 13, 10, 5, R(2.5, p, 2.5)),
    path('M10 13L8.5 4.5C10.5 6 12 3 13.5 3.5S15 5.5 16.5 5L14 13'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sippy-cup': P(5, ['swing'], swing(ALL, [12, 21.5], 8)),
  'baby-spoon': P(4, ['swing'], swing(ALL, [11.95, 12.05], 14)),
  'baby-bowl': P(6, ['swing'], swing([2, 3], [13, 11], -10)),
  'booster-seat': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'baby-bib': P(2, ['swing'], swing(ALL, [12, 3], 8)),
  diaper: P(4, ['rattle'], rattle(ALL, [12, 12.5], 0.8)),
  'diaper-bag': P(5, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'changing-table': P(5, ['rattle'], rattle(ALL, [12, 19.5], 0.8)),
  'diaper-pail': P(4, ['lift'], lift([1, 2], [12, 8.5], 1)),
  'wet-wipe-pack': P(3, ['lift'], lift(2, [12.5, 13], 1.2)),
}
