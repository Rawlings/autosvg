// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pressure-tank': 'industry',
  'shower-mixer-bar': 'industry',
  'hand-shower': 'industry',
  'toilet-flange': 'industry',
  'wax-ring': 'industry',
  'fill-valve': 'industry',
  'flapper-valve': 'industry',
  'toilet-cistern-button': 'industry',
  'drain-cleaner-bottle': 'industry',
  'pipe-lagging': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'pressure-tank': (p) => [
    rect(3, 10, 18, 9, R(4.5, p, 4.5)),
    round(12, 5.5, 2.5, p),
    path('M12 8L12 10'),
    path('M7.5 19L7.5 21.5'),
    path('M16.5 19L16.5 21.5'),
  ],
  'shower-mixer-bar': (p) => [
    rect(6.5, 6.5, 11, 4, R(1, p, 2)),
    rect(2.5, 5.5, 4, 6, R(1.5, p, 2)),
    rect(17.5, 5.5, 4, 6, R(1.5, p, 2)),
    path('M12 10.5L12 15.5C12 19.5 17.5 19.5 17.5 15.5'),
  ],
  'hand-shower': () => [
    path('M5 12L13.5 3.5C16.5 4.5 17.5 6.5 16.5 9.5L21 19.5L18 21L13 12C10 14 6.5 13.5 5 12Z'),
    path('M5 15.5L3.5 18'),
    path('M8.5 16.5L8 19.5'),
    path('M11.5 17L12 20'),
  ],
  'toilet-flange': () => [
    path('M3 10C3 7.8 7 6 12 6S21 7.8 21 10S17 14 12 14S3 12.2 3 10Z'),
    path('M8 10C8 9 9.8 8.2 12 8.2S16 9 16 10S14.2 11.8 12 11.8S8 11 8 10Z'),
    path('M7 13.34L7 19C7 20 9.2 21 12 21S17 20 17 19L17 13.34'),
    path('M5.5 10L5.5 3'),
    path('M18.5 10L18.5 3'),
  ],
  'wax-ring': () => [
    path('M3 10C3 6.7 7 4.5 12 4.5S21 6.7 21 10S17 15.5 12 15.5S3 13.3 3 10Z'),
    path('M8.5 10C8.5 8.9 10 8 12 8S15.5 8.9 15.5 10S14 12 12 12S8.5 11.1 8.5 10Z'),
    path('M3 10L3 14C3 17.3 7 19.5 12 19.5S21 17.3 21 14L21 10'),
  ],
  'fill-valve': (p) => [
    rect(8, 3, 6, 3.5, R(1, p, 1.75)),
    rect(6, 9, 10, 6, R(2, p, 3)),
    path('M11 6.5L11 9'),
    path('M11 15L11 21.5'),
    path('M7.5 18.5L14.5 18.5'),
    pline(
      [
        [14, 4.5],
        [18, 4.5],
        [18, 9],
      ],
      [0, 1.5, 0],
      p,
    ),
  ],
  'flapper-valve': () => [
    path('M5 15C6 10 11 7 17 7.5Z'),
    path('M3.5 16L20.5 16'),
    path('M7 16L7 21'),
    path('M17 16L17 21'),
    path('M14 7.5L14 3L20 3'),
  ],
  'toilet-cistern-button': (p) => [round(12, 12, 9, p), round(12, 12, 5.5, p), path('M10 6.89L10 17.11')],
  'drain-cleaner-bottle': (p) => [
    rect(9, 2.5, 6, 3.5, R(1, p, 1.75)),
    path(
      'M9.5 5.89L9.5 7C9.5 8.5 6 9 6 12L6 19.5C6 20.7 6.8 21.5 8 21.5L16 21.5C17.2 21.5 18 20.7 18 19.5L18 12C18 9 14.5 8.5 14.5 7L14.5 5.89',
    ),
    poly(
      [
        [12, 11.5],
        [15.5, 17.5],
        [8.5, 17.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'pipe-lagging': (p) => [
    rect(6, 6, 12, 12, R(3, p, 6)),
    path('M2.5 10L6 10'),
    path('M2.5 14L6 14'),
    path('M18 10L21.5 10'),
    path('M18 14L21.5 14'),
    path('M10 6L10 18'),
    path('M14 6L14 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pressure-tank': P(5, ['pop'], pop(1, [12, 8], 0.12)),
  'shower-mixer-bar': P(4, ['turn'], press([1, 2], [12, 8.5], 1)),
  'hand-shower': P(4, ['spray'], lift([1, 2, 3], [7.75, 15.5], 1)),
  'toilet-flange': P(5, ['lift'], lift([3, 4], [12, 6.5], 1.2)),
  'wax-ring': P(3, ['press'], press(ALL, [12, 19.5], 1)),
  'fill-valve': P(6, ['float'], lift(1, [11, 12], 1.2)),
  'flapper-valve': withStates(
    P(5, ['flush', 'open'], swing([0, 4], [5, 15], -12), on(0, [5, 15], ramp(2, { r: -25 }))),
    ['open'],
  ),
  'toilet-cistern-button': P(3, ['press'], pop([1, 2], [12, 12], 0.12)),
  'drain-cleaner-bottle': P(3, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'pipe-lagging': P(7, ['rattle'], rattle(ALL, [12, 12], 0.8)),
}
