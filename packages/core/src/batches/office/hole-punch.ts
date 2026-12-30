// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, press, pulse, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hole-punch': 'office',
  'staple-remover': 'office',
  'letter-opener': 'office',
  'stamp-pad': 'office',
  'date-stamp': 'office',
  'numbering-stamp': 'office',
  'wax-stick': 'office',
  'sealing-stamp': 'office',
  'envelope-stack': 'office',
  'airmail-envelope': 'office',
}

export const recipes: Record<string, Recipe> = {
  'hole-punch': (p) => [
    poly(
      [
        [3, 3],
        [21, 8],
        [20, 11.5],
        [2.5, 7],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M14 10L14 16.5M18 11L18 16.5'),
    rect(2.5, 16.5, 19, 4.5, R(1.5, p, 2.25)),
    path('M7 8.1L7 13'),
  ],
  'staple-remover': (p) => [
    path('M2.5 4.5C6 3.5 9 4 11 6L20.5 15L16 15.5L11 11.5L4.5 9.5C3 9 2.5 7.5 2.5 4.5Z'),
    path('M2.5 19.5C6 20.5 9 20 11 18L20.5 9L16 8.5L11 12.5L4.5 14.5C3 15 2.5 16.5 2.5 19.5Z'),
    round(9, 12, 1.5, p),
  ],
  'letter-opener': (p) => [
    rect(2.5, 12, 19, 9.5, R(2, p, 4.75)),
    path('M2.5 13.5L12 18.5L21.5 13.5'),
    poly(
      [
        [8, 12],
        [14, 5],
        [17, 8],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [19.06, 1.82],
        [21.54, 4.29],
        [17.29, 8.54],
        [14.82, 6.06],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
  ],
  'stamp-pad': (p) => [
    rect(4.5, 3, 15, 9, R(2, p, 4.5)),
    rect(2.5, 12, 19, 9, R(2, p, 4.5)),
    rect(6, 14.5, 12, 4, R(1, p, 2)),
    path('M8 7.5L16 7.5'),
  ],
  'date-stamp': (p) => [
    round(12, 5, 2.5, p),
    path('M12 7.5L12 10.5'),
    rect(4.5, 10.5, 15, 7.5, R(1.5, p, 3.75)),
    path('M7.5 14.25L9.5 14.25M11 14.25L13 14.25M14.5 14.25L16.5 14.25'),
    path('M4 21.5L20 21.5'),
  ],
  'numbering-stamp': (p) => [
    rect(8.5, 2.5, 7, 3.5, R(1.5, p, 1.75)),
    path('M12 6L12 9.5'),
    rect(3.5, 9.5, 17, 12, R(2, p, 6)),
    rect(6.5, 12.5, 3, 6, R(1.5, p, 1.5)),
    rect(10.5, 12.5, 3, 6, R(1.5, p, 1.5)),
    rect(14.5, 12.5, 3, 6, R(1.5, p, 1.5)),
  ],
  'wax-stick': (p) => [
    poly(
      [
        [12.38, 6.59],
        [16.98, 10.45],
        [8.62, 20.41],
        [4.02, 16.55],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M16 3C17.5 5 18.5 6 18.5 7.2A2.5 2.5 0 0 1 13.5 7.2C13.5 6 14.5 5 16 3Z'),
    path('M11.5 21.5C11.5 20 13.5 19.5 15.5 19.5S20 20 20 21.5Z'),
  ],
  'sealing-stamp': (p) => [
    path('M9.5 12C11 9.5 8.5 8.5 8.5 6A3.5 3.5 0 0 1 15.5 6C15.5 8.5 13 9.5 14.5 12Z'),
    rect(6.5, 12, 11, 3.5, R(1, p, 1.75)),
    path(
      'M5.5 20.5C5.5 19 7.5 19 8.5 19S10.5 18 12 18S14.5 19 15.5 19S18.5 19 18.5 20.5S15.5 21.5 12 21.5S5.5 22 5.5 20.5Z',
    ),
  ],
  'envelope-stack': (p) => [
    rect(2.5, 10, 15.5, 11, R(2, p, 5.5)),
    path('M2.5 11.5L10.25 16L18 11.5'),
    pline(
      [
        [5.5, 10],
        [5.5, 6.5],
        [20.5, 6.5],
        [20.5, 17.5],
        [18, 17.5],
      ],
      [0, 2, 2, 2, 0],
      p,
    ),
    pline(
      [
        [8.5, 6.5],
        [8.5, 3],
        [21.5, 3],
      ],
      [0, 2, 0],
      p,
    ),
  ],
  'airmail-envelope': (p) => [
    rect(2.5, 4.5, 19, 15, R(2, p, 7.5)),
    path('M8 10l4 3 4-3'),
    path('M8 4.5L5.5 8M13.5 4.5L11 8M19 4.5L16.5 8M7.5 16L5 19.5M13 16L10.5 19.5M18.5 16L16 19.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hole-punch': P(4, ['punch'], press([0, 3], [20.64, 3.41], 1.2)),
  'staple-remover': P(3, ['snap'], swing(0, [9, 12], 8), swing(1, [9, 12], -8)),
  'letter-opener': P(4, ['slit'], lift([2, 3], [15.07, 6.84], 0), ...stagger([2, 3], { x: -1.5, y: 0.5 })),
  'stamp-pad': P(4, ['open'], swing([0, 3], [4.5, 12], -8)),
  'date-stamp': P(5, ['stamp'], press([0, 1, 2, 3], [12, 18], 1.5)),
  'numbering-stamp': P(6, ['click'], press([0, 1], [12, 6], 1), on(4, [12, 15.5], pulse(1, { t: 0, w: 1, y: -1 }))),
  'wax-stick': P(3, ['flicker'], flicker(1, [16, 9.7])),
  'sealing-stamp': P(3, ['seal'], press([0, 1], [12, 15.5], 1.2)),
  'envelope-stack': P(4, ['fan'], lift([2, 3], [13.5, 10.25], 1)),
  'airmail-envelope': P(3, ['send'], lift(ALL, [12, 12], 1)),
}
