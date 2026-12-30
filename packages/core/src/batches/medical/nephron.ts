// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  nephron: 'medical',
  'urine-test-strip': 'medical',
  'fistula-needle': 'medical',
  'kidney-cross-section': 'medical',
  'ureter-stent': 'medical',
  'bladder-scanner': 'medical',
}

export const recipes: Record<string, Recipe> = {
  nephron: (p) => [
    round(7.5, 7, 1.5, p),
    path('M10.5 10.5C8 13 3.5 11 3.5 7S8 1.5 11 3.5'),
    path('M11 3.5C13.5 1.5 15 5.5 16.5 4.5'),
    path('M10.5 10.5C13.5 10.5 11.5 13.5 11.5 15.5L11.5 18C11.5 21.5 16.5 21.5 16.5 18L16.5 8.5'),
    pline(
      [
        [16.5, 8.5],
        [21, 4],
        [21, 21],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'urine-test-strip': (p) => [
    rect(4.5, 2.5, 6.5, 19, R(1.5, p, 3.25)),
    path('M4.5 7L11 7'),
    path('M4.5 11.5L11 11.5'),
    path('M4.5 16L11 16'),
    path('M17 11.5C18.8 14 20 15.8 20 17.5C20 19.3 18.7 20.5 17 20.5S14 19.3 14 17.5C14 15.8 15.2 14 17 11.5Z'),
  ],
  'fistula-needle': (p) => [
    path('M3 3L9.73 9.41'),
    path('M10 10C8 6 10.5 3.5 13 4S15 8 10 10Z'),
    path('M10 10C6 8 3.5 10.5 4 13S8 15 10 10Z'),
    poly(
      [
        [9, 11],
        [11, 9],
        [14.5, 12.5],
        [12.5, 14.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M13.5 13.5C16 16 14.5 19 17 20.5S21 19.5 21 17'),
  ],
  'kidney-cross-section': () => [
    path(
      'M10 2.5C5.5 2.5 3 7 3 12S5.5 21.5 10 21.5C13.5 21.5 16 19.5 16 17C16 15 14 14.5 14 12S16 9 16 7C16 4.5 13.5 2.5 10 2.5Z',
    ),
    path('M14 12L18 12C20 12 21 13 21 15L21 21.5'),
    path('M10.5 6C10.5 8.5 9 9.5 6.5 9C8 11 8 13 6.5 15C9 14.5 10.5 15.5 10.5 18'),
    path('M14 12C12 12 10.5 12.8 9.5 12'),
  ],
  'ureter-stent': () => [
    path(
      'M8 8C5.5 8.5 4.5 6 5 4.5S7.5 2 9.5 2.5S12 4.5 12 6.5L12 17.5C12 19.5 12.5 21 14.5 21.5S18.5 21 19 19.5S18.5 15.5 16 16',
    ),
  ],
  'bladder-scanner': (p) => [
    rect(2.5, 3, 14, 12.5, R(2, p, 6.25)),
    path('M9.5 5.5L5.5 11.5C8 13.5 11 13.5 13.5 11.5Z'),
    path('M9.5 15.5L9.5 21M5.5 21L13.5 21'),
    path('M16.5 7.5L17.5 7.5C18.7 7.5 19.5 8.3 19.5 9.5L19.5 13'),
    path('M18 13L21 13L21 17C21 19 20.5 21 19.5 21S18 19 18 17Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  nephron: P(5, ['pop'], pop(0, [7.5, 7], 0.25)),
  'urine-test-strip': P(5, ['lift'], lift(4, [17, 16], 1.2)),
  'fistula-needle': P(5, ['lift'], lift(ALL, [12, 11.98], 1)),
  'kidney-cross-section': P(4, ['pop'], pop(2, [10.5, 12], 0.12)),
  'ureter-stent': P(1, ['swing'], swing(ALL, [12, 12], 8)),
  'bladder-scanner': P(5, ['rattle'], rattle([3, 4], [18.75, 7.5], 0.8)),
}
