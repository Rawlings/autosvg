// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, pulse, rattle, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  derailleur: 'transport',
  'cassette-cog': 'transport',
  chainring: 'transport',
  'brake-lever': 'transport',
  'spoked-wheel': 'transport',
  'inner-tube': 'transport',
  'handlebar-grip': 'transport',
  kickstand: 'transport',
  'windscreen-fairing': 'transport',
  'carbon-brake-rotor': 'transport',
}

export const recipes: Record<string, Recipe> = {
  derailleur: (p) => [
    round(7.5, 5.5, 2.5, p),
    path('M10 5.5L15.5 8L16.43 12.18M6.5 7.8L10.45 15.77'),
    round(15.5, 14.5, 2.5, p),
    round(9, 18.5, 2.5, p),
    path('M10 16.2L14 12.4'),
    path('M10.5 20.5L17 16.6'),
  ],
  'cassette-cog': (p) => [
    path(
      'M12.00 4.40 L14.68 2.88 L15.70 3.25 L16.11 5.61 L19.18 5.78 L19.84 6.64 L18.91 8.84 L21.40 10.65 L21.50 11.73 L19.52 13.08 L20.64 15.95 L20.14 16.91 L17.74 16.98 L17.14 19.99 L16.19 20.53 L14.14 19.29 L12.00 21.50 L10.92 21.44 L9.86 19.29 L6.86 19.99 L5.99 19.35 L6.26 16.98 L3.36 15.95 L2.96 14.94 L4.48 13.08 L2.60 10.65 L2.81 9.58 L5.09 8.84 L4.82 5.78 L5.58 5.00 L7.89 5.61 L9.32 2.88 L10.38 2.64z',
    ),
    round(12, 12, 4.5, p),
    round(12, 12, 2, p),
  ],
  chainring: (p) => [
    path(
      'M12.00 3.80 L12.93 2.55 L13.85 2.68 L14.38 4.15 L15.14 4.42 L16.48 3.62 L17.28 4.10 L17.20 5.66 L17.80 6.20 L19.34 5.97 L19.90 6.72 L19.23 8.13 L19.58 8.86 L21.09 9.24 L21.32 10.15 L20.16 11.20 L20.20 12.00 L21.45 12.93 L21.32 13.85 L19.85 14.38 L19.58 15.14 L20.38 16.48 L19.90 17.28 L18.34 17.20 L17.80 17.80 L18.03 19.34 L17.28 19.90 L15.87 19.23 L15.14 19.58 L14.76 21.09 L13.85 21.32 L12.80 20.16 L12.00 20.20 L11.07 21.45 L10.15 21.32 L9.62 19.85 L8.86 19.58 L7.52 20.38 L6.72 19.90 L6.80 18.34 L6.20 17.80 L4.66 18.03 L4.10 17.28 L4.77 15.87 L4.42 15.14 L2.91 14.76 L2.68 13.85 L3.84 12.80 L3.80 12.00 L2.55 11.07 L2.68 10.15 L4.15 9.62 L4.42 8.86 L3.62 7.52 L4.10 6.72 L5.66 6.80 L6.20 6.20 L5.97 4.66 L6.72 4.10 L8.13 4.77 L8.86 4.42 L9.24 2.91 L10.15 2.68 L11.20 3.84z',
    ),
    round(12, 12, 5.5, p),
    round(12, 12, 2, p),
    path('M12 10V6.5M13.9 11.4l3.3-1.1M13.2 13.6l2 2.8M10.8 13.6l-2 2.8M10.1 11.4L6.8 10.3'),
  ],
  'brake-lever': (p) => [
    rect(10, 4, 11.5, 4, R(2, p, 2)),
    rect(5.5, 3, 4.5, 6, R(1, p, 2.25)),
    path('M6.5 9C6.5 15 11 20 17.71 19.89M9 9C9.5 14 13 17 17.9 17.8'),
    round(19.5, 19, 2, p),
    path('M5.5 5.5C3.5 5.5 2.5 6.5 2.5 9L2.5 15'),
  ],
  'spoked-wheel': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 2, p),
    path(
      'M12 2.5V10M12 14v7.5M2.5 12H10M14 12h7.5M5.3 5.3l5.3 5.3M13.4 13.4l5.3 5.3M18.7 5.3l-5.3 5.3M10.6 13.4l-5.3 5.3',
    ),
  ],
  'inner-tube': (p) => [round(11, 13, 8.5, p), round(11, 13, 5.5, p), path('M17 7L20 4'), path('M18.5 2.5L21.5 5.5')],
  'handlebar-grip': (p) => [
    path('M2 10h3M2 14h3'),
    rect(5, 6.5, 3, 11, R(1.5, p, 1.5)),
    path('M8 8h11a2.5 2.5 0 0 1 2.5 2.5v3A2.5 2.5 0 0 1 19 16H8'),
    path('M11.5 8L11.5 16'),
    path('M15 8L15 16'),
    path('M18.5 8L18.5 16'),
  ],
  kickstand: (p) => [
    round(8.5, 12.5, 6, p),
    dot(8.5, 12.5),
    poly(
      [
        [8.5, 12.5],
        [13.5, 3.5],
        [18, 12.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M14 12.5L18 20.5'),
    path('M15.5 20.5L21.5 20.5'),
  ],
  'windscreen-fairing': (p) => [
    path('M3 9.5L15 9.5C18.5 9.5 21.5 11 21.5 13C21.5 14.5 20 15 18.5 15L5 15Z'),
    path('M8.5 9.5C8 6.5 6.5 4 4 2.5C10 2.5 14.5 5 16.5 9.5'),
    dot(17.5, 12.5),
    round(15.5, 18.5, 3, p),
    path('M11.5 15L15.5 18.5'),
  ],
  'carbon-brake-rotor': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 3.5, p),
    dot(12, 5.5),
    dot(17.5, 9),
    dot(17.5, 15),
    dot(12, 18.5),
    dot(6.5, 15),
    dot(6.5, 9),
  ],
}

export const poses: Record<string, PoseSpec> = {
  derailleur: P(6, ['swing'], swing(ALL, [7.5, 5.5], 8)),
  'cassette-cog': P(
    3,
    ['spin'],
    on(0, [12.05, 12.07], wave(1, { n: 1, r: 16 })),
    on([1, 2], [12, 12], pulse(1, { t: 0.2, w: 0.7, r: -16, s: 0.08 })),
  ),
  chainring: P(
    4,
    ['spin'],
    on(0, [12, 12], wave(1, { n: 1, r: 16 })),
    on([1, 2, 3], [12, 12], pulse(1, { t: 0.2, w: 0.7, r: -20 })),
  ),
  'brake-lever': P(5, ['press'], swing([2, 3], [8, 9], -10)),
  'spoked-wheel': P(
    3,
    ['spin'],
    on(0, [12, 12], wave(1, { n: 1, r: 22 })),
    on([1, 2], [12, 12], pulse(1, { t: 0.2, w: 0.7, r: 30, s: 0.05 })),
  ),
  'inner-tube': P(4, ['pop'], pop(ALL, [12, 12], 0.08)),
  'handlebar-grip': P(6, ['rattle'], swing(ALL, [4, 12], 6)),
  kickstand: P(5, ['swing'], swing([3, 4], [14, 12.5], 14)),
  'windscreen-fairing': P(5, ['rattle'], rattle(ALL, [12.25, 21.5], 0.8)),
  'carbon-brake-rotor': P(
    8,
    ['spin'],
    on(0, [12, 12], wave(1, { n: 1, r: 16 })),
    on([1, 2, 3, 4, 5, 6, 7], [12, 12], pulse(1, { t: 0.2, w: 0.7, r: 30 })),
  ),
}
