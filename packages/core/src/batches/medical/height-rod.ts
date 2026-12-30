// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'height-rod': 'medical',
  'commode-chair': 'medical',
  'bed-rail': 'medical',
  'hand-hygiene-hands': 'medical',
  'isolation-gown': 'medical',
  'bouffant-cap': 'medical',
  'wall-oxygen-outlet': 'medical',
  'linen-cart': 'medical',
  'wheeled-stool': 'medical',
  'kick-bucket': 'medical',
  'cotton-ball-jar': 'medical',
  'applicator-swab': 'medical',
  'specimen-cup': 'medical',
  'medicine-cup': 'medical',
  'blood-collection-tube': 'medical',
  molar: 'medical',
}

export const recipes: Record<string, Recipe> = {
  'height-rod': (p) => [
    path('M5 2.5L5 21'),
    path('M3 21L21 21'),
    path('M5 6L18 6'),
    round(14, 11.5, 2.5, p),
    path('M9.5 21V20A4.5 3.5 0 0 1 18.5 20V21'),
    path('M5 11L7.5 11'),
    path('M5 16L7.5 16'),
  ],
  'commode-chair': (p) => [
    path('M5.5 3L5.5 21.5'),
    path('M5.5 12L18 12'),
    path('M18 12L18 21.5'),
    pline(
      [
        [5.5, 7.5],
        [16, 7.5],
        [16, 12],
      ],
      [0, 2, 0],
      p,
    ),
    path('M8 12L9 18H14.5L15.5 12'),
  ],
  'bed-rail': (p) => [
    path('M2.5 4L2.5 21'),
    path('M21.5 9L21.5 21'),
    rect(2.5, 15.5, 19, 3, R(1, p, 1.5)),
    rect(6, 7, 12, 6, R(2, p, 3)),
    path('M10 7L10 13'),
    path('M14 7L14 13'),
    path('M8 13L8 15.5'),
    path('M16 13L16 15.5'),
  ],
  'hand-hygiene-hands': () => [
    path('M12 2.5C13.8 5 15 6.6 15 8.2C15 9.9 13.7 11 12 11S9 9.9 9 8.2C9 6.6 10.2 5 12 2.5z'),
    path('M2.5 14.5C4.5 13 6.5 12.8 8.5 13.5L13 15C14.8 15.6 14.3 18 12.5 18H9'),
    path('M12.5 18L18 15C20.5 13.8 22.5 16.4 20.2 17.8L15 21C14 21.6 12.5 21.7 11 21.4L2.5 19.5'),
  ],
  'isolation-gown': () => [
    path(
      'M9 3L5.5 4.5L2.5 16L5.5 17L7.5 10V21H16.5V10L18.5 17L21.5 16L18.5 4.5L15 3C14.8 4.7 13.6 5.8 12 5.8S9.2 4.7 9 3z',
    ),
    path('M7.5 13L16.5 13'),
    path('M10 18L12 13L14 18'),
  ],
  'bouffant-cap': (p) => [
    path('M5.51 16.01C1.5 12 3.5 4.5 12 4.5S22.5 12 18.49 16.01'),
    rect(5, 15.5, 14, 3.5, R(1.75, p, 1.75)),
    path('M8 13L7 10.5'),
    path('M12 12.5L12 9.5'),
    path('M16 13L17 10.5'),
  ],
  'wall-oxygen-outlet': (p) => [
    rect(4, 2.5, 16, 19, R(2.5, p, 8)),
    round(12, 8.5, 3, p),
    dot(12, 8.5),
    round(10, 16, 2, p),
    path('M13.75 15C13.75 14 16.25 14 16.25 15C16.25 16 13.75 17 13.75 18H16.25'),
  ],
  'linen-cart': (p) => [
    path('M5.5 7.5C5.5 4.5 9 3 11.5 5C13.5 1.5 18.5 3.5 18.5 7.5'),
    poly(
      [
        [4, 7.5],
        [20, 7.5],
        [18, 16],
        [6, 16],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M8 16L8 18'),
    path('M16 16L16 18'),
    round(8, 19.5, 1.5, p),
    round(16, 19.5, 1.5, p),
  ],
  'wheeled-stool': (p) => [
    rect(5, 3.5, 14, 4.5, R(2, p, 2.25)),
    path('M12 8L12 16.5'),
    pline(
      [
        [12, 11.5],
        [16, 11.5],
        [16, 13.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M5.29 20.09C7.8 15.3 16.2 15.3 18.71 20.09'),
    dot(5, 20.5),
    dot(12, 20.5),
    dot(19, 20.5),
  ],
  'kick-bucket': (p) => [
    poly(
      [
        [5, 4],
        [19, 4],
        [17, 14.5],
        [7, 14.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M3.5 4L20.5 4'),
    path('M4 16.5L20 16.5'),
    round(6.5, 19, 1.5, p),
    round(17.5, 19, 1.5, p),
  ],
  'cotton-ball-jar': (p) => [
    rect(5, 7, 14, 14.5, R(3, p, 7)),
    rect(7.5, 3.5, 9, 3.5, R(1, p, 1.75)),
    round(9.5, 17, 2.5, p),
    round(14.5, 17, 2.5, p),
    round(12, 12.5, 2.5, p),
  ],
  'applicator-swab': (p) => [
    path('M2.5 20.5L13.5 9.5'),
    poly(
      [
        [18.41, 2.05],
        [22.3, 5.94],
        [15.94, 12.3],
        [12.05, 8.41],
      ],
      [2.75, 2.75, 2.75, 2.75],
      p,
    ),
  ],
  'specimen-cup': (p) => [
    rect(5.5, 3, 13, 4.5, R(1.5, p, 2.25)),
    path('M7 7.5V19C7 20.1 7.9 21 9 21H15C16.1 21 17 20.1 17 19V7.5'),
    path('M14 11L17 11'),
    path('M15 14L17 14'),
    path('M14 17L17 17'),
  ],
  'medicine-cup': (p) => [
    poly(
      [
        [4.5, 4.5],
        [19.5, 4.5],
        [17, 20],
        [7, 20],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M5.79 12.5Q9 10.5 12 12.5T18.21 12.5'),
    path('M14 8L19 8'),
  ],
  'blood-collection-tube': (p) => [
    rect(4.5, 3, 9, 4.5, R(1.5, p, 2.25)),
    path('M6 7.5V18C6 19.7 7.3 21 9 21S12 19.7 12 18V7.5'),
    path('M6 13L12 13'),
    path('M18 11C19.5 13 20.5 14.5 20.5 16C20.5 17.4 19.4 18.5 18 18.5S15.5 17.4 15.5 16C15.5 14.5 16.5 13 18 11z'),
  ],
  molar: () => [
    path(
      'M7.5 3C9.5 3 10.5 4.5 12 4.5S14.5 3 16.5 3C19.5 3 21 5.5 20.5 8.5C20 11.5 18.5 12.5 18 15.5C17.5 18.5 17.3 21 15.8 21C14 21 14.3 15 12 15S10 21 8.2 21C6.7 21 6.5 18.5 6 15.5C5.5 12.5 4 11.5 3.5 8.5C3 5.5 4.5 3 7.5 3z',
    ),
    path('M8 8.5Q10 10.5 12 8.5T16 8.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'height-rod': P(7, ['press'], lift([2, 3], [11.5, 10], -1)),
  'commode-chair': P(5, ['lift'], lift(4, [11.75, 18], -1)),
  'bed-rail': P(8, ['lift'], lift([3, 4, 5, 6, 7], [12, 15.5], 1)),
  'hand-hygiene-hands': P(3, ['drip'], lift(0, [12, 11], -1)),
  'isolation-gown': P(3, ['swing'], swing(ALL, [12, 3], 4)),
  'bouffant-cap': P(5, ['pop'], pop(ALL, [12, 19], 0.08)),
  'wall-oxygen-outlet': P(5, ['press'], press([1, 2], [12, 8.5], 1)),
  'linen-cart': P(6, ['rattle'], rattle(ALL, [12, 21], 1)),
  'wheeled-stool': P(7, ['press'], press([0, 1, 2], [12, 10], 1)),
  'kick-bucket': P(5, ['rattle'], rattle(ALL, [12, 20.5], 1)),
  'cotton-ball-jar': P(5, ['bounce'], lift(4, [12, 15], 1)),
  'applicator-swab': P(2, ['swing'], swing(ALL, [2.5, 20.5], 6)),
  'specimen-cup': P(5, ['lift'], lift(0, [12, 7.5], 1)),
  'medicine-cup': P(3, ['swing'], swing(ALL, [12, 20], 5)),
  'blood-collection-tube': P(4, ['drip'], lift(3, [18, 11], -1)),
  molar: P(2, ['pop'], pop(ALL, [12, 12], 0.1)),
}
