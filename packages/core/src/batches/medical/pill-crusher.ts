// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pill-crusher': 'medical',
  'pill-counting-tray': 'medical',
  'prescription-pad': 'medical',
  'prescription-bag': 'medical',
  'medicine-syrup': 'medical',
  'medicine-spoon': 'medical',
  'dosing-cup': 'medical',
  'oral-syringe': 'medical',
  ampoule: 'medical',
  'vaccine-vial': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'pill-crusher': (p) => [
    path('M7 3L17 3'),
    path('M12 3L12 7'),
    rect(6, 7, 12, 4.5, R(1.5, p, 2.25)),
    path('M7.5 11.5L7.5 19C7.5 20.5 8.5 21.5 10 21.5L14 21.5C15.5 21.5 16.5 20.5 16.5 19L16.5 11.5'),
    dot(10.5, 18),
    dot(14, 17),
  ],
  'pill-counting-tray': (p) => [
    poly(
      [
        [2.5, 5],
        [17, 5],
        [21.5, 9.5],
        [21.5, 19],
        [2.5, 19],
      ],
      [2, 2, 2, 2, 2],
      p,
    ),
    path('M16 5L16 19'),
    poly(
      [
        [4.64, 9.85],
        [9.14, 6.69],
        [10.86, 9.15],
        [6.36, 12.31],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [8.89, 12.48],
        [13.88, 14.8],
        [12.61, 17.52],
        [7.62, 15.2],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(6, 15.5, 1, p),
  ],
  'prescription-pad': (p) => [
    rect(5, 4, 14, 17.5, R(2, p, 7)),
    path('M9 2.5L9 5.5M12 2.5L12 5.5M15 2.5L15 5.5'),
    path('M9.2 17.5L9.2 9.5L11.5 9.5C14.5 9.5 14.5 13.7 11.5 13.7L9.2 13.7M11.5 13.7L15.7 18.5M15.5 14L12 18.5'),
  ],
  'prescription-bag': () => [
    path(
      'M5 4L7.3 2.5L9.7 4L12 2.5L14.3 4L16.6 2.5L19 4L19 19.5C19 20.6 18.1 21.5 17 21.5L7 21.5C5.9 21.5 5 20.6 5 19.5Z',
    ),
    path('M5 8L19 8'),
    path('M9.5 18.5L9.5 11.5L11.5 11.5C14.2 11.5 14.2 15.3 11.5 15.3L9.5 15.3M11.5 15.3L15 19M15 15.3L12 19'),
  ],
  'medicine-syrup': (p) => [
    rect(5.5, 2.5, 6, 3.5, R(1, p, 1.75)),
    rect(3.5, 6, 10, 15.5, R(2.5, p, 5)),
    path('M8.5 11.5L8.5 17.5M5.5 14.5L11.5 14.5'),
    path('M19 6C20.7 6 21.5 7.6 21.5 9.2S20.5 12 19 12S16.5 10.8 16.5 9.2S17.3 6 19 6Z'),
    path('M19 12L19 21.5'),
  ],
  'medicine-spoon': () => [
    path('M3 13L12 13C12 16.5 10 18.5 7.5 18.5S3 16.5 3 13Z'),
    path('M12 13L21.5 13'),
    path('M7.5 4.5C9 6.5 10 7.7 10 8.9C10 10.3 8.9 11.2 7.5 11.2S5 10.3 5 8.9C5 7.7 6 6.5 7.5 4.5Z'),
  ],
  'dosing-cup': () => [
    path('M4.5 3.5L19.5 3.5L17.5 19.5C17.3 20.8 16.4 21.5 15.2 21.5L8.8 21.5C7.6 21.5 6.7 20.8 6.5 19.5Z'),
    path('M14 8L18.9 8'),
    path('M14 12L18.4 12'),
    path('M14 16L17.9 16'),
    path('M5.7 13C7.2 11.8 8.7 11.8 10.2 13'),
  ],
  'oral-syringe': (p) => [
    poly(
      [
        [14.41, 5.34],
        [18.66, 9.59],
        [10.88, 17.36],
        [6.64, 13.12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [18.3, 3.58],
        [20.42, 5.7],
        [17.6, 8.53],
        [15.47, 6.4],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M5.22 11.71L12.29 18.78'),
    path('M8.76 15.24L5.93 18.07M3.81 15.95L8.05 20.19'),
    path('M11.94 7.82L13.71 9.59M10.17 9.59L11.94 11.35M8.4 11.35L10.17 13.12'),
  ],
  ampoule: () => [
    path(
      'M12 2.5C13.3 2.5 14.2 3.3 14.2 4.4C14.2 5.4 13.2 5.9 13.2 6.8C13.2 8.5 16.5 9.5 16.5 12.2L16.5 19.5C16.5 20.7 15.5 21.5 14.2 21.5L9.8 21.5C8.5 21.5 7.5 20.7 7.5 19.5L7.5 12.2C7.5 9.5 10.8 8.5 10.8 6.8C10.8 5.9 9.8 5.4 9.8 4.4C9.8 3.3 10.7 2.5 12 2.5Z',
    ),
    path('M10.8 7L13.2 7'),
    path('M7.5 14.5C9 13.5 10.5 13.5 12 14.5S15 15.5 16.5 14.5'),
  ],
  'vaccine-vial': (p) => [
    rect(8, 2.5, 8, 3.5, R(1, p, 1.75)),
    path(
      'M9.5 6L9.5 8C7.5 8.5 6 9.5 6 11.5L6 19C6 20.5 7 21.5 8.5 21.5L15.5 21.5C17 21.5 18 20.5 18 19L18 11.5C18 9.5 16.5 8.5 14.5 8L14.5 6',
    ),
    path('M6 12L18 12'),
    path('M6 18.5L18 18.5'),
    path('M12 13.8L12 16.8M10.5 15.3L13.5 15.3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pill-crusher': P(6, ['swing'], swing(0, [12, 3], 16)),
  'pill-counting-tray': P(5, ['rattle'], rattle([2, 3, 4], [9.19, 12.15], 0.8)),
  'prescription-pad': P(3, ['pop'], pop(2, [12.45, 14], 0.12)),
  'prescription-bag': P(3, ['swing'], swing(ALL, [12, 2.5], 6)),
  'medicine-syrup': P(5, ['lift'], lift([3, 4], [19, 13.75], 1)),
  'medicine-spoon': P(3, ['lift'], lift(2, [7.5, 7.85], 1.5)),
  'dosing-cup': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'oral-syringe': P(5, ['press'], press([2, 3], [8.05, 15.95], 1)),
  ampoule: P(3, ['swing'], swing(ALL, [12, 21.5], 8)),
  'vaccine-vial': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
}
