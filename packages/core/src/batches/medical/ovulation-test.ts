// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, press, rattle, stagger } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ovulation-test': 'medical',
  'ivf-egg-injection': 'medical',
  'embryo-dish': 'medical',
  'cryo-straw': 'medical',
  'sample-tank': 'medical',
  karyotype: 'medical',
  'cheek-swab': 'medical',
  'saliva-tube': 'medical',
  'dna-test-kit': 'medical',
  'family-pedigree-chart': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'ovulation-test': (p) => [
    rect(9.5, 2.5, 5, 4.5, R(1.5, p, 2.25)),
    rect(7, 7, 10, 14.5, R(3, p, 5)),
    round(12, 12.5, 3, p),
    dot(12, 12.5),
    path('M10 18L14 18'),
  ],
  'ivf-egg-injection': (p) => [
    round(11, 12, 6.5, p),
    round(9.5, 12, 2, p),
    path('M22 12L12.5 12L15 10.5'),
    path('M1.5 9.5L4.5 9.5C5.5 11 5.5 13 4.5 14.5L1.5 14.5'),
  ],
  'embryo-dish': (p) => [
    path('M2.5 10C2.5 7 6.5 5 12 5S21.5 7 21.5 10S17.5 15 12 15S2.5 13 2.5 10Z'),
    path('M2.5 10L2.5 14C2.5 17 6.5 19 12 19S21.5 17 21.5 14L21.5 10'),
    round(8.5, 10, 2, p),
    round(15, 10.5, 2, p),
  ],
  'cryo-straw': (p) => [
    poly(
      [
        [16.3, 1.87],
        [19.13, 4.7],
        [5.7, 18.13],
        [2.87, 15.3],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M12.41 5.76L15.24 8.59'),
    path('M7.46 10.71L10.29 13.54'),
    path('M17.5 14L17.5 21M14.5 15.75L20.5 19.25M14.5 19.25L20.5 15.75'),
  ],
  'sample-tank': (p) => [
    rect(4.5, 7.5, 15, 14, R(4, p, 7)),
    path('M9 7.5L9 4.5L15 4.5L15 7.5'),
    path('M7.5 2.5L16.5 2.5'),
    path('M10.5 11.5L13.5 11.5M10.5 11.5L10.5 16C10.5 18 13.5 18 13.5 16L13.5 11.5'),
  ],
  karyotype: () => [
    path('M3.5 3C3.5 5.5 4.5 7 5.5 7S7.5 5.5 7.5 3M3.5 11C3.5 8.5 4.5 7 5.5 7S7.5 8.5 7.5 11'),
    path('M10 3C10 5.5 11 7 12 7S14 5.5 14 3M10 11C10 8.5 11 7 12 7S14 8.5 14 11'),
    path('M16.5 3C16.5 5.5 17.5 7 18.5 7S20.5 5.5 20.5 3M16.5 11C16.5 8.5 17.5 7 18.5 7S20.5 8.5 20.5 11'),
    path('M3.5 14.5C3.5 16.5 4.5 17 5.5 17S7.5 16.5 7.5 14.5M3.5 21.5C3.5 18.5 4.5 17 5.5 17S7.5 18.5 7.5 21.5'),
    path('M10 14.5C10 16.5 11 17 12 17S14 16.5 14 14.5M10 21.5C10 18.5 11 17 12 17S14 18.5 14 21.5'),
    path(
      'M16.5 14.5C16.5 16.5 17.5 17 18.5 17S20.5 16.5 20.5 14.5M16.5 21.5C16.5 18.5 17.5 17 18.5 17S20.5 18.5 20.5 21.5',
    ),
  ],
  'cheek-swab': (p) => [
    round(10.5, 12.5, 8.5, p),
    dot(8, 10.5),
    dot(13, 10.5),
    path('M7.5 15.5C9 17 11 17 12.5 16'),
    path('M17.11 13.34L22 7'),
    round(16, 15, 2, p),
  ],
  'saliva-tube': (p) => [
    poly(
      [
        [5.5, 2.5],
        [18.5, 2.5],
        [14.5, 8],
        [9.5, 8],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9 7.7L9 18.5C9 22.5 15 22.5 15 18.5L15 7.7'),
    path('M9 14L15 14'),
    dot(12, 17.5),
  ],
  'dna-test-kit': (p) => [
    rect(2.5, 2.5, 7.5, 3.5, R(1, p, 1.75)),
    path('M3.5 6L3.5 18.5C3.5 22.5 9 22.5 9 18.5L9 6'),
    path('M14 2.5C14 7.5 21 7 21 12S14 16.5 14 21.5'),
    path('M21 2.5C21 7.5 14 7 14 12S21 16.5 21 21.5'),
  ],
  'family-pedigree-chart': (p) => [
    rect(2.5, 2.5, 6, 6, R(1, p, 3)),
    round(18.5, 5.5, 3, p),
    path('M8.5 5.5L15.5 5.5M12 5.5L12 12M5.5 15L5.5 12L18.5 12L18.5 15'),
    round(5.5, 18, 3, p),
    rect(15.5, 15, 6, 6, R(1, p, 3)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ovulation-test': P(5, ['blink'], pop([2, 3], [12, 12.5], 0.15)),
  'ivf-egg-injection': P(4, ['poke'], press(2, [12.5, 11.25], 1.2)),
  'embryo-dish': P(4, ['float'], ...stagger([2, 3], { x: 0, y: -1 })),
  'cryo-straw': P(4, ['chill'], pop(3, [17.5, 17.5], 0.15)),
  'sample-tank': P(4, ['lift'], lift(2, [12, 2.5], 1)),
  karyotype: P(6, ['pop'], ...stagger([0, 1, 2], { x: 0, y: -1 })),
  'cheek-swab': P(6, ['rub'], rattle([4, 5], [18, 12], 1)),
  'saliva-tube': P(4, ['drip'], pop(3, [12, 17.5], 0.3)),
  'dna-test-kit': P(4, ['twist'], press([2, 3], [17.5, 12], 0.8)),
  'family-pedigree-chart': P(5, ['pop'], ...stagger([3, 4], { x: 0, y: -1 })),
}
