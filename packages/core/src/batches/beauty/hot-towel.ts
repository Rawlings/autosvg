// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hot-towel': 'beauty',
  'aftershave-bottle': 'beauty',
  'talc-shaker': 'beauty',
  'pomade-tin': 'beauty',
  'styling-gel': 'beauty',
  't-blade-trimmer': 'beauty',
  'nose-hair-trimmer': 'beauty',
  'flat-top-comb': 'beauty',
}

export const recipes: Record<string, Recipe> = {
  'hot-towel': (p) => [
    rect(3, 11, 18, 5, R(2.5, p, 2.5)),
    rect(3, 16, 18, 5, R(2.5, p, 2.5)),
    path('M8 8C7 6.5 9 5.5 8 3.5M12 8C11 6.5 13 5.5 12 3.5M16 8C15 6.5 17 5.5 16 3.5'),
  ],
  'aftershave-bottle': (p) => [
    rect(8.5, 2.5, 7, 4.5, R(1, p, 2.25)),
    path('M10.5 7L10.5 9.5'),
    path('M13.5 7L13.5 9.5'),
    rect(5, 9.5, 14, 12, R(3.5, p, 6)),
    path('M12 12.5C13.2 14 14 15 14 16A2 2 0 0 1 10 16C10 15 10.8 14 12 12.5Z'),
  ],
  'talc-shaker': (p) => [
    rect(7, 9.5, 10, 12, R(2.5, p, 5)),
    path('M9.5 9.5C9.5 5.5 14.5 5.5 14.5 9.5'),
    dot(8.5, 4.5),
    dot(12, 3),
    dot(15.5, 4.5),
    path('M7 13.5L17 13.5'),
  ],
  'pomade-tin': () => [
    path('M3 13C3 11 7 9.5 12 9.5S21 11 21 13S17 16.5 12 16.5S3 15 3 13Z'),
    path('M3 13L3 17.5C3 19.5 7 21 12 21S21 19.5 21 17.5L21 13'),
    path('M7.5 12.5C7 9.5 9.5 8.5 11.5 8.5C12 6.5 12 4.5 13.5 3.5C13.5 5.5 17 6.5 16.5 12.5'),
  ],
  'styling-gel': (p) => [
    rect(5, 2.5, 14, 4, R(1, p, 2)),
    path('M6 6.5L6 18C6 20.2 7.5 21.5 9.5 21.5L14.5 21.5C16.5 21.5 18 20.2 18 18L18 6.5'),
    path('M6 12C8 10.5 10 10.5 12 12S16 13.5 18 12'),
    round(10, 16.5, 1.5, p),
    dot(14, 17.5),
  ],
  't-blade-trimmer': (p) => [
    path(
      'M5 5.5L19 5.5L19 8.5L14.5 8.5L14.5 11L15.5 13L15.5 19.5C15.5 20.7 14.7 21.5 13.5 21.5L10.5 21.5C9.3 21.5 8.5 20.7 8.5 19.5L8.5 13L9.5 11L9.5 8.5L5 8.5Z',
    ),
    path('M6.5 5.5L6.5 2.5M10 5.5L10 2.5M14 5.5L14 2.5M17.5 5.5L17.5 2.5'),
    rect(11, 13.5, 2, 4, R(1, p, 1)),
  ],
  'nose-hair-trimmer': (p) => [
    path('M9.5 2.5C9.5 6 4 9 4 12C4 14 6 14.5 7.5 14C8 15.5 10.5 15.5 11.22 13.73'),
    poly(
      [
        [10.69, 14.66],
        [14.52, 11.45],
        [20.63, 18.72],
        [16.8, 21.94],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M11.67 14.11L9.85 12.1C8.57 10.57 10.86 8.64 12.15 10.17L13.81 12.32'),
    path('M14.54 15.35L16.14 17.27'),
  ],
  'flat-top-comb': (p) => [
    rect(2.5, 4, 19, 8, R(1.5, p, 4)),
    rect(8, 6.5, 8, 3, R(1.5, p, 1.5)),
    dot(12, 8),
    path('M4.5 12L4.5 20M8.25 12L8.25 20M12 12L12 20M15.75 12L15.75 20M19.5 12L19.5 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hot-towel': P(3, ['lift'], lift(2, [12, 5.75], 1)),
  'aftershave-bottle': P(5, ['press'], press(0, [12, 7], 0.8)),
  'talc-shaker': P(6, ['rattle'], rattle(ALL, [12, 21.5], 1)),
  'pomade-tin': P(3, ['press'], press(2, [11.99, 12.5], 0.8)),
  'styling-gel': P(5, ['swing'], swing(ALL, [12, 21.5], 6)),
  't-blade-trimmer': P(3, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'nose-hair-trimmer': P(4, ['rattle'], rattle([1, 2, 3], [14.64, 15.37], 0.8)),
  'flat-top-comb': P(4, ['swing'], swing(ALL, [12, 12], 6)),
}
