// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  otoscope: 'medical',
  'inner-ear-cochlea': 'medical',
  larynx: 'medical',
  'vocal-cords': 'medical',
  sinus: 'medical',
  'head-mirror': 'medical',
  'nasal-speculum': 'medical',
  'ear-syringe': 'medical',
}

export const recipes: Record<string, Recipe> = {
  otoscope: (p) => [
    poly(
      [
        [3, 8],
        [10, 5],
        [10, 12],
      ],
      [1, 1, 1],
      p,
    ),
    rect(10, 3, 7, 11, R(2.5, p, 3.5)),
    path('M20 6.5L20 10.5'),
    rect(11, 14, 5, 7.5, R(2, p, 2.5)),
    path('M17 8.5L20 8.5'),
  ],
  'inner-ear-cochlea': () => [
    path(
      'M3 20L10 20C15.5 20 20 16.5 20 11.5C20 7.5 17 5 13.5 5S7 7.5 7 11.5C7 14.5 9.5 16.5 12 16.5S16.5 14.5 16.5 12S15 8.5 13 8.5S10 10 10 11.5S11 13.5 12 13.5',
    ),
    path('M7.5 9C3 9 2.5 3 6.5 3C9.5 3 10.5 5.5 9.13 6.57'),
  ],
  larynx: (p) => [
    path('M5 3C7.5 3 10 4 12 6.5C14 4 16.5 3 19 3C19 7.5 18.2 10.5 16 12.5L8 12.5C5.8 10.5 5 7.5 5 3Z'),
    rect(8, 12.5, 8, 9, R(1.5, p, 4)),
    path('M8 15.5L16 15.5'),
    path('M8 18.5L16 18.5'),
  ],
  'vocal-cords': (p) => [
    path('M12 2.5C17 2.5 20.5 7 20.5 12S17 21.5 12 21.5S3.5 17 3.5 12S7 2.5 12 2.5Z'),
    path('M12 6C11.5 10 10 13.5 7.79 16.79M12 6C12.5 10 14 13.5 16.21 16.79'),
    round(8.5, 17.5, 1, p),
    round(15.5, 17.5, 1, p),
  ],
  sinus: (p) => [
    path(
      'M9 21.5L9 18.5L7 18.5C6 18.5 5.5 18 5.5 17L5.5 14.5L3.5 13.5C4.3 12.2 5.5 10.8 5.5 9C6 5.2 8.8 2.5 13 2.5C17.5 2.5 21 5.5 21 10C21 13 19.5 15 17.5 16.5L17.5 21.5',
    ),
    round(10.5, 8.5, 2, p),
    path('M9 12.5C11 11.5 14 12 14 14S12 16.5 10.5 16S8.5 13.5 9 12.5Z'),
  ],
  'head-mirror': (p) => [
    path('M12 2.5C17 2.5 21 6.5 21 12S17 21.5 12 21.5S3 17.5 3 12S7 2.5 12 2.5Z'),
    path('M3.55 8.5L8.5 8.5'),
    path('M15.5 8.5L20.45 8.5'),
    round(12, 8.5, 3.5, p),
    dot(8.5, 13.5),
    dot(15.5, 13.5),
    path('M9 17C11 18.5 13 18.5 15 17'),
  ],
  'nasal-speculum': (p) => [
    path('M10.75 11.67L6 3C8 2 9.5 2.5 10 4L12 10.5L14 4C14.5 2.5 16 2 18 3L13.25 11.67'),
    round(12, 12.5, 1.5, p),
    path('M11.17 13.75C10 17 7.5 18 6.5 21.5'),
    path('M12.83 13.75C14 17 16.5 18 17.5 21.5'),
    path('M8.88 17.5L15.12 17.5'),
  ],
  'ear-syringe': () => [
    path(
      'M11.5 2.5L12.5 2.5L13.5 9.5C16.5 10.5 18.5 13 18.5 15.5C18.5 19 15.5 21.5 12 21.5S5.5 19 5.5 15.5C5.5 13 7.5 10.5 10.5 9.5Z',
    ),
    path('M9 15.5C9 14 10 13 11.5 12.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  otoscope: P(5, ['swing'], swing(ALL, [12.12, 21.5], 8)),
  'inner-ear-cochlea': P(2, ['pop'], pop(0, [11.5, 12.5], 0.08)),
  larynx: P(4, ['lift'], lift(ALL, [12, 12.25], 0.8)),
  'vocal-cords': P(4, ['rattle'], rattle(1, [12, 11.39], 0.8)),
  sinus: P(3, ['flicker'], flicker([1, 2], [11.25, 11.34])),
  'head-mirror': P(7, ['flicker'], flicker(3, [12, 8.5])),
  'nasal-speculum': P(5, ['rattle'], rattle(0, [12, 7.07], 0.8)),
  'ear-syringe': P(2, ['press'], press(0, [12, 21.5], 1)),
}
