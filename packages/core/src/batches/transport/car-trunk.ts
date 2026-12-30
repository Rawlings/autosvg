// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'car-trunk': 'transport',
  'tire-tread': 'transport',
  'spare-tire': 'transport',
  'tire-gauge': 'transport',
  'tire-chain': 'transport',
  'snow-tire': 'transport',
  'car-lift': 'transport',
  'radiator-cap': 'transport',
  'fuel-tank': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'car-trunk': (p) => [
    pline(
      [
        [5, 17.5],
        [2.5, 17.5],
        [2.5, 11],
        [9, 11],
        [12, 7],
        [17, 7],
        [21.5, 13],
        [21.5, 17.5],
        [19.5, 17.5],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M9 17.5L15.5 17.5'),
    round(7, 17.5, 2, p),
    round(17.5, 17.5, 2, p),
    path('M8.92 10.84L3 4.5'),
  ],
  'tire-tread': (p) => [
    rect(5.5, 2.5, 13, 19, R(4, p, 6.5)),
    path('M5.5 7L12 10L18.5 7'),
    path('M5.5 12L12 15L18.5 12'),
    path('M5.5 17L12 20L18.5 17'),
  ],
  'spare-tire': (p) => [
    poly(
      [
        [3, 18],
        [3, 9.5],
        [5.5, 3.5],
        [18.5, 3.5],
        [21, 9.5],
        [21, 18],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M3.61 8L20.39 8'),
    round(12, 13, 3, p),
    path('M5.5 18V21M18.5 18V21'),
    path('M3 13L5.5 13'),
    path('M18.5 13L21 13'),
  ],
  'tire-gauge': (p) => [
    round(9, 9, 6.5, p),
    path('M8.65 8.65L12 6.5'),
    path('M13.6 13.6L18.5 18.5'),
    path('M17 20L20 17L21.5 18.5L18.5 21.5Z'),
    dot(9, 9),
  ],
  'tire-chain': (p) => [rect(5, 2.5, 14, 19, R(4, p, 7)), path('M5 6.5l14 5.5-14 5.5'), path('M19 6.5L5 12l14 5.5')],
  'snow-tire': (p) => [
    round(10, 14, 7.5, p),
    round(10, 14, 3, p),
    path('M18.5 2.5L18.5 9.5M15.5 4.3L21.5 7.7M21.5 4.3L14.93 8.35'),
  ],
  'car-lift': (p) => [
    poly(
      [
        [7, 9.5],
        [7, 6.5],
        [9, 6],
        [10.5, 3.5],
        [14.5, 3.5],
        [16.5, 6],
        [17, 6.5],
        [17, 9.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M3 3.5L3 20.5'),
    path('M21 3.5L21 20.5'),
    path('M3 13L21 13'),
    round(9.5, 11, 1.5, p),
    round(14.5, 11, 1.5, p),
  ],
  'radiator-cap': (p) => [
    path('M5 17L5 14.5C5 12.5 8 11 12 11S19 12.5 19 14.5L19 17Z'),
    rect(8, 17, 8, 3.5, R(1, p, 1.75)),
    path('M2.5 15L5 15'),
    path('M19 15L21.5 15'),
    path('M9.5 8C8.3 6.5 10.7 5.5 9.5 4M14.5 8C13.3 6.5 15.7 5.5 14.5 4'),
  ],
  'fuel-tank': (p) => [
    rect(2.5, 8.5, 19, 11, R(3, p, 5.5)),
    path('M6 8.5L6 5L10 5L10 8.5'),
    path('M6 5L10 5'),
    path('M15 11.5C16.5 13.5 17 14.3 17 15.3A2 2 0 0 1 13 15.3C13 14.3 13.5 13.5 15 11.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'car-trunk': P(5, ['open'], swing(4, [9, 11], -10)),
  'tire-tread': P(4, ['roll'], lift(ALL, [12, 12], 1)),
  'spare-tire': P(6, ['bounce'], rattle(ALL, [12, 21], 0.8)),
  'tire-gauge': P(5, ['measure'], swing(1, [9, 9], 30)),
  'tire-chain': P(3, ['roll'], lift(ALL, [12, 12], 1)),
  'snow-tire': P(3, ['roll'], swing([0, 1], [10, 14], 30)),
  'car-lift': P(6, ['raise'], lift([0, 3, 4, 5], [12, 8.25], 1)),
  'radiator-cap': P(5, ['twist'], rattle(ALL, [12, 12.25], 0.8)),
  'fuel-tank': P(4, ['slosh'], rattle(ALL, [12, 19.5], 0.8)),
}
