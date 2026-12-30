// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, pulse, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'shoe-cover': 'medical',
  'instrument-tray': 'medical',
  autoclave: 'medical',
  'scrub-sink': 'medical',
  'butterfly-needle': 'medical',
  'drip-stand': 'medical',
  'cautery-pencil': 'medical',
  'headlamp-surgical': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'shoe-cover': () => [
    path(
      'M3.5 6.5C5.5 7.5 9.5 7.5 11.5 6.5C11.5 9.5 14.5 11 17.5 11.8S21.5 13.8 21.5 15.8C21.5 17.3 20.5 18 19 18L5 18C3.5 18 3 17 3 15.5C3 12.5 3.5 9.5 3.5 6.5Z',
    ),
    path('M3.37 9.45L5.8 10.7L7.6 9.5L9.4 10.7L11.2 9.5'),
    path('M3 15L8 15'),
  ],
  'instrument-tray': (p) => [
    path('M2.5 14L21.5 14L19.5 20.5L4.5 20.5Z'),
    path('M6 14L6 8.5C6 6 7 4 9 3.5L9 14'),
    round(14, 5.5, 2, p),
    round(19, 5.5, 2, p),
    path('M15 7.2L18 14M18 7.2L15 14'),
  ],
  autoclave: (p) => [
    rect(3, 2.5, 18, 19, R(3, p, 9)),
    path('M3 7.5L21 7.5'),
    round(12, 14.5, 4.5, p),
    path('M12 12.5L12 16.5M10 14.5L14 14.5'),
    dot(6.5, 5),
    path('M12 5L17 5'),
  ],
  'scrub-sink': () => [
    path('M2.5 12.5L21.5 12.5L21.5 15C21.5 18 19 20.5 16 20.5L8 20.5C5 20.5 2.5 18 2.5 15Z'),
    path('M17 12.5L17 6C17 2 11 2 11 6L11 6.5'),
    dot(11, 9.5),
    path('M6.5 9L6.5 12.5'),
    path('M5 9L8 9'),
  ],
  'butterfly-needle': (p) => [
    path('M2.5 12L9 12'),
    rect(9, 10.5, 7, 3, R(1, p, 1.5)),
    path('M10 10.5L7.5 4.5C9.5 3 13.5 3 16.5 4.5L15 10.5'),
    path('M10 13.5L7.5 19.5C10.5 21 14.5 21 16.5 19.5L15 13.5'),
    path('M16 12C19 12 21.5 13 21.5 16S20 20.5 18 20'),
  ],
  'drip-stand': (p) => [
    path('M14 3L14 19'),
    path('M8 6L8 4.5C8 2.5 11 3 14 3S20 2.5 20 4.5L20 6'),
    rect(5, 8, 6, 8, R(2, p, 3)),
    path('M8 6L8 8'),
    path('M9 21.5L14 19L19 21.5'),
    path('M8 16L8 17C8 19 11 19 10.6 20.7'),
  ],
  'cautery-pencil': (p) => [
    poly(
      [
        [13.83, 5.34],
        [17.01, 8.53],
        [8.53, 17.01],
        [5.34, 13.83],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M15.24 6.76L18.42 3.58'),
    dot(13, 9.5),
    dot(10, 12),
    path('M6.8 15.2C4 18 7 21 10 19.5S15 19 14.5 20.5'),
  ],
  'headlamp-surgical': (p) => [
    round(12, 12, 4, p),
    round(12, 12, 1.5, p),
    path('M8 12L3 12C3 6.5 7 2.5 12 2.5S21 6.5 21 12L16 12'),
    path('M12 18.5L12 21.5M7.5 17.5L5.5 20M16.5 17.5L18.5 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'shoe-cover': P(3, ['slip'], lift(ALL, [12.25, 18], 1), pop(1, [7.29, 10.07], 0.15)),
  'instrument-tray': P(5, ['clink'], rattle(ALL, [12, 20.5], 0.8), lift(1, [7.5, 8.75], -0.8)),
  autoclave: P(6, ['cycle'], swing(3, [12, 14.5], 90), on(4, [6.5, 5], pulse(1, { t: 0.2, w: 0.8, s: 0.4 }))),
  'scrub-sink': P(5, ['wash'], lift(2, [11, 9.5], 1.5), swing(4, [6.5, 9], 20)),
  'butterfly-needle': P(
    5,
    ['flutter'],
    on(2, [12, 10.5], pulse(1, { v: -0.12 })),
    on(3, [12, 13.5], pulse(1, { v: -0.12 })),
    swing(4, [16, 12], 5),
  ),
  'drip-stand': P(6, ['drip'], swing([2, 3], [8, 6], 5), on(5, [9.32, 16], pulse(1, { t: 0.3, w: 0.7, v: 0.06 }))),
  'cautery-pencil': P(
    5,
    ['zap'],
    lift([0, 1, 2, 3], [18.42, 3.58], 1.2),
    on(1, [16.83, 5.17], pulse(1, { t: 0.3, w: 0.7, s: 0.15 })),
  ),
  'headlamp-surgical': P(4, ['shine'], swing(3, [12, 12], 8), pop(1, [12, 12], 0.3)),
}
