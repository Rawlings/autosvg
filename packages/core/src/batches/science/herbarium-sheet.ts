// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'herbarium-sheet': 'science',
  'specimen-jar': 'science',
  'insect-pin-box': 'science',
  'butterfly-net': 'science',
  'magnifying-loupe': 'science',
  'field-notebook': 'science',
  'camera-trap': 'science',
  'tracking-collar': 'science',
  'bird-ring': 'science',
  bat: 'science',
}

export const recipes: Record<string, Recipe> = {
  'herbarium-sheet': (p) => [
    rect(4, 2.5, 16, 19, R(2, p, 8)),
    path('M11 17V6'),
    path('M11 9.5C8.5 9.5 7 8 7 5.5C9.5 5.5 11 7 11 9.5ZM11 13C13.5 13 15 11.5 15 9C12.5 9 11 10.5 11 13Z'),
    rect(13, 16, 4.5, 3, R(0.5, p, 1.5)),
  ],
  'specimen-jar': (p) => [
    rect(6, 2.5, 12, 3.5, R(1, p, 1.75)),
    path('M7 6L7 19A2.5 2.5 0 0 0 9.5 21.5L14.5 21.5A2.5 2.5 0 0 0 17 19L17 6'),
    path('M7 9.5L17 9.5'),
    path('M12 12.5C14 12.5 14.5 14 14.5 15.5S13.5 18.5 12 18.5S9.5 17 9.5 15.5S10 12.5 12 12.5Z'),
    path('M9.9 13.7L8.5 13M14.1 13.7L15.5 13M9.9 17.3L8.5 18M14.1 17.3L15.5 18'),
  ],
  'insect-pin-box': (p) => [
    rect(2.5, 4, 19, 16, R(2, p, 8)),
    path('M12 9.5C13.2 9.5 13.8 11 13.8 13S13 17 12 17S10.2 15 10.2 13S10.8 9.5 12 9.5Z'),
    path('M10.5 11C7 8 5 9.5 5.5 11.5S8 13 10.2 13M13.5 11C17 8 19 9.5 18.5 11.5S16 13 13.8 13'),
    path('M12 7.5L12 9.5'),
    round(12, 7, 0.5, p),
  ],
  'butterfly-net': () => [
    path('M17.9 3.6C19.5 5.2 18.3 9.3 15.5 12.1S9.7 15.5 8.1 13.9S7.7 8.7 10.5 5.9S16.3 2 17.9 3.6Z'),
    path('M17.9 3.6C21.5 8 22 17.5 19 20.5C15.5 21 10.5 17 8.1 13.9'),
    path('M8.1 13.9L3 21'),
  ],
  'magnifying-loupe': (p) => [
    round(9, 9, 6.5, p),
    round(9, 9, 3, p),
    poly(
      [
        [15.29, 11.56],
        [22.36, 18.63],
        [18.83, 22.16],
        [11.76, 15.09],
      ],
      [2.5, 2.5, 2.5, 2.5],
      p,
    ),
    dot(17.5, 17.5),
  ],
  'field-notebook': (p) => [
    rect(5, 2.5, 14, 19, R(2, p, 7)),
    path('M8.5 2.5L8.5 21.5'),
    path('M16.5 2.5L16.5 21.5'),
    path('M10.8 13C11.5 10.5 13.5 9.5 14.5 9.5C14.5 12 13.3 13.8 10.8 13Z'),
  ],
  'camera-trap': (p) => [
    rect(5, 3, 14, 18, R(3, p, 7)),
    round(12, 12.5, 3.5, p),
    rect(9, 5.5, 6, 3, R(1, p, 1.5)),
    dot(12, 18.5),
    path('M2.5 12.5L5 12.5'),
    path('M19 12.5L21.5 12.5'),
  ],
  'tracking-collar': (p) => [
    path('M3 11C3 8.5 7 6.5 12 6.5S21 8.5 21 11S17 15.5 12 15.5S3 13.5 3 11Z'),
    path('M3 11L3 14C3 16.5 7 18.5 12 18.5S21 16.5 21 14L21 11'),
    rect(9, 15.5, 6, 6, R(1.5, p, 3)),
    path('M9.5 4.5A3.5 3.5 0 0 1 14.5 4.5'),
    dot(12, 18.5),
  ],
  'bird-ring': (p) => [
    path('M12 2.5L12 8'),
    rect(8.5, 8, 7, 6, R(1.5, p, 3)),
    path('M10.5 11L13.5 11'),
    path('M12 14L12 17.5'),
    path('M12 17.5C9.5 17.5 7.5 19 7 21.5M12 17.5C14.5 17.5 17 18.5 18 21M12 17.5C12 19 11.5 20.5 11.5 21.5'),
  ],
  bat: () => [
    path(
      'M12 9L13 7.5L14 9.5C14.5 9.5 17 8 21.5 6C22 10 21 14 19 16C18.5 14.5 17 14.5 16 15.5C15.5 14 14 14 13.5 15L12 17.5L10.5 15C10 14 8.5 14 8 15.5C7 14.5 5.5 14.5 5 16C3 14 2 10 2.5 6C7 8 9.5 9.5 10 9.5L11 7.5Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'herbarium-sheet': P(4, ['flip'], swing([1, 2], [11, 17], 6)),
  'specimen-jar': P(5, ['float'], lift([3, 4], [12, 15.5], 1)),
  'insect-pin-box': P(5, ['pin'], press([3, 4], [12, 6.5], 0.8)),
  'butterfly-net': P(3, ['swing'], swing(ALL, [3, 21], 8)),
  'magnifying-loupe': P(4, ['zoom'], pop([0, 1], [9, 9], 0.08), swing([2, 3], [13.5, 13.5], 8)),
  'field-notebook': P(4, ['flip'], pop(3, [10.8, 13.19], 0.15)),
  'camera-trap': P(6, ['snap'], pop(1, [12, 12.5], 0.2), press(2, [12, 7], 0.8)),
  'tracking-collar': P(
    5,
    ['signal'],
    on(3, [12, 3.97], pulse(1, { t: 0, w: 0.6, y: -1, s: 0.15 })),
    on([2, 4], [12, 15.5], pulse(1, { t: 0.3, w: 0.6, y: 0.6 })),
  ),
  'bird-ring': P(5, ['band'], swing(ALL, [12.5, 2.5], 6)),
  bat: P(1, ['flap'], swing(ALL, [12, 11.75], 8), pop(0, [12, 11.75], 0.1)),
}
