// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'water-slide': 'sport',
  'wave-pool': 'sport',
  'inflatable-banana': 'sport',
  parasail: 'sport',
  'bicycle-helmet': 'sport',
  'bicycle-wheel': 'sport',
  'bicycle-chain': 'sport',
  'bicycle-pedal': 'sport',
  'bicycle-saddle': 'sport',
  handlebar: 'sport',
}

export const recipes: Record<string, Recipe> = {
  'water-slide': () => [
    path('M3.5 20.5L3.5 3L7.5 3'),
    path('M7.5 3C14.5 3 8.5 11 14.5 12.5C17.5 13.3 19.5 14 20.5 16'),
    path('M7.5 7.5C9.5 7.5 8.5 14 13 16C14.5 16.7 16 17 16.5 17.5'),
    path('M7.5 20C9 18.5 10.5 18.5 12 20S15 21.5 16.5 20S19.5 18.5 20.5 20'),
    path('M3.5 9L7.5 7.5'),
  ],
  'wave-pool': () => [
    path('M3 5L3 17C3 18.5 4 19.5 5.5 19.5L18.5 19.5C20 19.5 21 18.5 21 17L21 5'),
    path('M3 13C5 9 8 7 11 8C13 8.7 13 11 11.5 11.5C10.5 11.8 9.5 11 10 10'),
    path('M11.5 11.5C13.5 13.5 17 14 21 11.5'),
  ],
  'inflatable-banana': () => [
    path('M2.5 5L4.5 4.5C6 8 9 9.5 13 9.5S19.5 8.5 21.5 6C21.5 11 18 14.5 12.5 14.5C7.5 14.5 4 11.5 2.5 5Z'),
    path('M8 8.5L8 6.5C8 4.5 11 4.5 11 6.5L11 9.36'),
    path('M13.5 9.5L13.5 7.5C13.5 5.5 16.5 5.5 16.5 7.5L16.5 9.15'),
    path('M3 18.5C4.5 17 6 17 7.5 18.5S10.5 20 12 18.5S15 17 16.5 18.5S19.5 20 21 18.5'),
  ],
  parasail: (p) => [
    path('M7 9C7 5 10 2.5 14 2.5S21 5 21 9C18.7 7.5 16.3 7.5 14 9C11.7 7.5 9.3 7.5 7 9Z'),
    path('M7 9L14 15L21 9'),
    round(14, 16.5, 1.5, p),
    path('M12.5 17L3 21.5'),
  ],
  'bicycle-helmet': (p) => [
    path(
      'M2.5 13.5C3 8 7.5 4.5 13 4.5S21.5 8.5 21.5 13C21.5 14 20.8 14.5 19.5 14.5C17 14.5 15 13.5 13 13.5C11.5 13.5 10.5 14.5 9 15.5Z',
    ),
    path('M8 9C10 7.5 13 7 15 7.5'),
    path('M13 10.5C15 10 17 10.5 18 11.5'),
    pline(
      [
        [9, 15.5],
        [12, 20],
        [14.5, 13.7],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'bicycle-wheel': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 7, p),
    path('M12 5L12 19'),
    path('M5.9 8.5L18.1 15.5'),
    path('M5.9 15.5L18.1 8.5'),
  ],
  'bicycle-chain': (p) => [
    path(
      'M6 8.5C7.5 8.5 8 10 9.5 10L14.5 10C16 10 16.5 8.5 18 8.5C20 8.5 21.5 10 21.5 12S20 15.5 18 15.5C16.5 15.5 16 14 14.5 14L9.5 14C8 14 7.5 15.5 6 15.5C4 15.5 2.5 14 2.5 12S4 8.5 6 8.5Z',
    ),
    round(6, 12, 1, p),
    round(12, 12, 1, p),
    round(18, 12, 1, p),
  ],
  'bicycle-pedal': (p) => [
    rect(8.5, 4, 12.5, 5, R(1.5, p, 2.5)),
    path('M12 6.5L17.5 6.5'),
    poly(
      [
        [2.21, 17.51],
        [11.76, 7.96],
        [15.29, 11.49],
        [5.74, 21.04],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    dot(6, 17.5),
  ],
  'bicycle-saddle': () => [
    path(
      'M2.5 4.5C6 3.5 9 5.5 12.5 6.5S19 7 20 7C22 7 22 10.5 19.5 10.5C16.5 10.5 14.5 10.5 12.5 11S8.5 13 6.5 12.5C3.5 11.5 2 7.5 2.5 4.5Z',
    ),
    path('M11 11.5L10 19.5'),
  ],
  handlebar: (p) => [
    path('M6.5 6C9.5 6 8 12 10.5 12L13.5 12C16 12 14.5 6 17.5 6'),
    rect(2.5, 4.5, 4, 3, R(1, p, 1.5)),
    rect(17.5, 4.5, 4, 3, R(1, p, 1.5)),
    path('M12 12L12 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'water-slide': P(5, ['press'], press(ALL, [12, 21.13], 1)),
  'wave-pool': P(3, ['lift'], lift([1, 2], [12, 13.19], 1)),
  'inflatable-banana': P(4, ['lift'], lift(ALL, [12, 19.63], 1)),
  parasail: P(4, ['swing'], swing([0, 1, 2], [3, 21.5], 4)),
  'bicycle-helmet': P(4, ['lift'], lift(ALL, [12, 18.86], 1)),
  'bicycle-wheel': P(5, ['swing'], swing(ALL, [12, 12], 30)),
  'bicycle-chain': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'bicycle-pedal': P(4, ['swing'], swing([0, 1, 2, 3], [6, 17.5], 8)),
  'bicycle-saddle': P(2, ['press'], press(ALL, [11.92, 19.5], 1)),
  handlebar: P(4, ['swing'], swing(ALL, [12, 19.5], 8)),
}
