// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'gel-capsule': 'medical',
  'medicine-cabinet': 'medical',
  'pill-bag-pouch': 'medical',
  'measuring-spoon-set': 'medical',
  'nasal-dropper': 'medical',
  'throat-spray': 'medical',
  'medicated-shampoo': 'medical',
  'bandage-roll': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'gel-capsule': () => [
    path(
      'M18.72 5.28C20.98 7.55 20.13 10.94 17.3 13.77L13.77 17.3C10.94 20.13 7.55 20.98 5.28 18.72S3.87 13.06 6.7 10.23L10.23 6.7C13.06 3.87 16.45 3.02 18.72 5.28Z',
    ),
    path('M9.67 11.08L12.14 8.61C13.2 7.55 14.4 7.05 15.68 7.19'),
  ],
  'medicine-cabinet': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    path('M4 16L20 16'),
    path('M12 6L12 13M8.5 9.5L15.5 9.5'),
    path('M10 18.8L14 18.8'),
  ],
  'pill-bag-pouch': (p) => [
    rect(4.5, 2.5, 15, 19, R(2.5, p, 7.5)),
    path('M4.5 7L19.5 7'),
    poly(
      [
        [6.65, 16.2],
        [11.85, 13.2],
        [13.35, 15.8],
        [8.15, 18.8],
      ],
      [1.6, 1.6, 1.6, 1.6],
      p,
    ),
    round(15, 12, 1.5, p),
    round(9.5, 11, 1.5, p),
  ],
  'measuring-spoon-set': (p) => [
    round(12, 4.5, 2, p),
    path('M10.8 6.2L6.87 11.24M12 6.5L12 14M13.2 6.2L17.2 11.5'),
    poly(
      [
        [5.77, 10.3],
        [9.46, 12.88],
        [5.73, 18.2],
        [2.04, 15.62],
      ],
      [2.2, 2.2, 2.2, 2.2],
      p,
    ),
    rect(9.5, 14, 5, 7.5, R(2.5, p, 2.5)),
    poly(
      [
        [15.04, 12.88],
        [18.73, 10.3],
        [22.46, 15.62],
        [18.77, 18.2],
      ],
      [2.2, 2.2, 2.2, 2.2],
      p,
    ),
  ],
  'nasal-dropper': (p) => [
    path('M10.5 4C10.5 9 3.5 12.5 3.5 16C3.5 18 5.2 18.8 7 18.2C7.5 20.2 10 21 11.5 19.7'),
    rect(14.5, 2.5, 5, 6, R(2.5, p, 2.5)),
    path('M13.5 8.5L20.5 8.5'),
    path('M15.2 8.5L15.2 14L17 16.5L18.8 14L18.8 8.5'),
    dot(17, 20),
  ],
  'throat-spray': (p) => [
    rect(3.5, 11, 9, 10, R(2.5, p, 4.5)),
    rect(6, 7.5, 4, 3.5, R(0.5, p, 1.75)),
    path('M8 7.5L8 4.5L17 4.5'),
    path('M19 3.3L20.5 2.8M19.5 4.5L21 4.5M19 5.7L20.5 6.2'),
    path('M3.5 16L12.5 16'),
  ],
  'medicated-shampoo': (p) => [
    path('M8 3L14 3M12 3L12 6.5'),
    rect(9.5, 6.5, 5, 3, R(0.5, p, 1.5)),
    path(
      'M9.5 9.5C7.5 9.5 6 11 6 13L6 19.5C6 20.7 6.8 21.5 8 21.5L16 21.5C17.2 21.5 18 20.7 18 19.5L18 13C18 11 16.5 9.5 14.5 9.5Z',
    ),
    path('M12 12.5L12 18.5M9 15.5L15 15.5'),
  ],
  'bandage-roll': (p) => [
    round(9, 12, 6.5, p),
    round(9, 12, 2, p),
    pline(
      [
        [9, 18.5],
        [21.5, 18.5],
        [21.5, 11],
        [15.42, 11],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M18.5 13.3L18.5 16.3M17 14.8L20 14.8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'gel-capsule': P(2, ['pop'], pop(ALL, [12, 12], 0.1)),
  'medicine-cabinet': P(4, ['rattle'], rattle(ALL, [12, 2.5], 0.8)),
  'pill-bag-pouch': P(5, ['rattle'], rattle([2, 3, 4], [11.85, 13.88], 0.8)),
  'measuring-spoon-set': P(5, ['swing'], swing([1, 2, 3, 4], [12, 4.5], 7)),
  'nasal-dropper': P(5, ['lift'], lift(4, [17, 20], 1.2)),
  'throat-spray': P(5, ['press'], press([1, 2], [11.5, 7.75], 1)),
  'medicated-shampoo': P(4, ['press'], press(0, [11, 4.75], 1)),
  'bandage-roll': P(4, ['swing'], swing([0, 1], [9, 12], 10)),
}
