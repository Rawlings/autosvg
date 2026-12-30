// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'foam-roller': 'health',
  'hand-grip-strengthener': 'health',
  'balance-board': 'health',
  'therapy-ball': 'health',
  'parallel-walking-bars': 'health',
  'shoulder-pulley': 'health',
  'goniometer-joint': 'health',
  'tens-unit': 'health',
  'resistance-band': 'health',
  'ice-pack': 'health',
  'hot-water-bottle': 'health',
  'heating-pad': 'health',
}

export const recipes: Record<string, Recipe> = {
  'foam-roller': () => [
    path('M6.5 6.5L17.5 6.5C19.7 6.5 21.5 9 21.5 12S19.7 17.5 17.5 17.5L6.5 17.5'),
    path('M6.5 6.5C8.7 6.5 10.5 9 10.5 12S8.7 17.5 6.5 17.5S2.5 15 2.5 12S4.3 6.5 6.5 6.5Z'),
    dot(6.5, 12),
    path('M15 6.5C16.5 9.3 16.5 14.7 15 17.5'),
  ],
  'hand-grip-strengthener': (p) => [
    round(12, 5.5, 3, p),
    path('M9.2 6.6L5 19.5C4.5 21.3 7.5 22.3 8 20.5L11 10.5'),
    path('M14.8 6.6L19 19.5C19.5 21.3 16.5 22.3 16 20.5L13 10.5'),
  ],
  'balance-board': (p) => [
    poly(
      [
        [2.62, 8.7],
        [21.33, 5.4],
        [21.86, 8.35],
        [3.14, 11.65],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8.07 10.78C8.5 18 17 17 16.93 9.22'),
    path('M3.5 18.5L21.5 18.5'),
  ],
  'therapy-ball': (p) => [
    round(12, 11, 8.5, p),
    path('M3.7 9C6.2 12.5 17.8 12.5 20.3 9'),
    path('M4.85 15.5C8 17.5 16 17.5 19.15 15.5'),
    path('M4 21.5L20 21.5'),
  ],
  'parallel-walking-bars': () => [
    path('M2.5 10L13 3.5'),
    path('M10.5 17L21.5 10'),
    path('M4 9.1L4 16'),
    path('M11.5 4.4L11.5 10'),
    path('M12 16L12 20.5'),
    path('M20 11L20 16'),
  ],
  'shoulder-pulley': (p) => [
    path('M4 2.5L20 2.5'),
    path('M12 2.5L12 5.5'),
    round(12, 8.5, 3, p),
    path('M9 8.5L9 18M15 8.5L15 13'),
    rect(6, 18, 6, 3, R(1.5, p, 1.5)),
    rect(12, 13, 6, 3, R(1.5, p, 1.5)),
  ],
  'goniometer-joint': (p) => [
    round(7.5, 16, 4.5, p),
    dot(7.5, 16),
    rect(12, 15, 9.5, 2.5, R(1.2, p, 1.25)),
    poly(
      [
        [8.88, 11.6],
        [13.63, 3.38],
        [15.8, 4.63],
        [11.05, 12.85],
      ],
      [1.2, 1.2, 1.2, 1.2],
      p,
    ),
  ],
  'tens-unit': (p) => [
    rect(6.5, 10.5, 11, 11, R(2.5, p, 5.5)),
    rect(9, 13, 6, 3.5, R(1, p, 1.75)),
    dot(12, 19),
    path('M9.5 10.5C9.5 8 6 9 6 6.5M14.5 10.5C14.5 8 18 9 18 6.5'),
    rect(3, 2.5, 6, 4, R(1.5, p, 2)),
    rect(15, 2.5, 6, 4, R(1.5, p, 2)),
  ],
  'resistance-band': (p) => [
    rect(2.5, 7.5, 3, 9, R(1.5, p, 1.5)),
    rect(18.5, 7.5, 3, 9, R(1.5, p, 1.5)),
    path('M5.5 8.5L9 12L5.5 15.5'),
    path('M18.5 8.5L15 12L18.5 15.5'),
    path('M9 12C11 15.5 13 8.5 15 12'),
  ],
  'ice-pack': (p) => [
    rect(3.5, 5, 17, 14, R(3.5, p, 7)),
    path('M12 8L12 16'),
    path('M8.5 10L15.5 14'),
    path('M15.5 10L8.5 14'),
  ],
  'hot-water-bottle': (p) => [
    path(
      'M8 2.5L16 2.5L14 6L14 7C17 7 18.5 8.5 18.5 11L18.5 17C18.5 18.5 17 19.5 15.5 19.5L8.5 19.5C7 19.5 5.5 18.5 5.5 17L5.5 11C5.5 8.5 7 7 10 7L10 6Z',
    ),
    rect(10, 19.5, 4, 2, R(1, p, 1)),
    path('M9 11.5L15 11.5'),
    path('M9 15.5L15 15.5'),
  ],
  'heating-pad': (p) => [
    rect(3, 2.5, 14, 14, R(3, p, 7)),
    path('M7 6C8.5 7.8 5.5 9.2 7 11M10 6C11.5 7.8 8.5 9.2 10 11M13 6C14.5 7.8 11.5 9.2 13 11'),
    path('M10 16.5C10 20.5 12 20 16 20'),
    rect(16, 18, 5.5, 3.5, R(1.5, p, 1.75)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'foam-roller': P(4, ['swing'], swing(ALL, [12, 12], 8)),
  'hand-grip-strengthener': P(3, ['press'], press(1, [7.97, 6.6], 0.8), press(2, [16.03, 6.6], 0.8)),
  'balance-board': P(3, ['swing'], swing(0, [12.5, 11], 10)),
  'therapy-ball': P(4, ['bounce'], lift([0, 1, 2], [12, 19.5], 1)),
  'parallel-walking-bars': P(6, ['step'], lift(ALL, [12, 20.5], 0.8)),
  'shoulder-pulley': P(6, ['lift'], press([3, 4], [10.5, 14.75], 1)),
  'goniometer-joint': P(4, ['swing'], swing(3, [7.5, 16], 15)),
  'tens-unit': P(6, ['pulse'], pop([4, 5], [12, 4.5], 0.1)),
  'resistance-band': P(5, ['press'], pop(ALL, [12, 12], 0.06)),
  'ice-pack': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'hot-water-bottle': P(4, ['swing'], swing(ALL, [12, 2.5], 8)),
  'heating-pad': P(4, ['pulse'], pop(1, [10, 8.5], 0.15)),
}
