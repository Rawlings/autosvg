// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'chicken-nugget': 'food',
  'rib-rack': 'food',
  popover: 'food',
  'vinegar-bottle': 'food',
  'margarine-tub': 'food',
  'pain-au-chocolat': 'food',
}

export const recipes: Record<string, Recipe> = {
  'chicken-nugget': () => [
    path('M4 9.5C3.5 6.5 6 4 9 4.5s5.5 1 5.5 4-2 5.5-5 5.5-5-1.5-5.5-4.5z'),
    path('M10.5 17c0-2.5 2-3 4-4s5-1.5 6 1 0 6-3 6-7 .5-7-3z'),
    dot(7.5, 8),
    dot(11, 10),
    dot(15.5, 17),
  ],
  'rib-rack': () => [
    path('M3.5 7C8 4 16 4 20.5 7L20.5 14.5C15 12.5 9 12.5 3.5 14.5Z'),
    path('M6 13.75L6 18C6 20 8.5 20 8.5 18L8.5 13.25'),
    path('M10.75 13L10.75 17.5C10.75 19.5 13.25 19.5 13.25 17.5L13.25 13'),
    path('M15.5 13.25L15.5 18C15.5 20 18 20 18 18L18 13.75'),
    path('M8 7.5L7 11'),
    path('M12.5 7L11.5 10.5'),
    path('M17 7.5L16 11'),
  ],
  popover: (p) => [
    pline(
      [
        [6.5, 14],
        [8, 20.5],
        [16, 20.5],
        [17.5, 14],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M6.5 14C3.5 13.5 3 9.5 6 8.5 5.5 4.5 10 2.5 13 4.5c3.5-1.5 7 1 5.5 4.5 3 1 2.5 5-1 5z'),
    path('M9.5 9c1-1.5 3-2 4.5-1'),
  ],
  'vinegar-bottle': (p) => [
    path('M10 5v4.5C7.5 10.5 6 13 6 15.5 6 19 8 21 12 21s6-2 6-5.5c0-2.5-1.5-5-4-6V5'),
    rect(9, 2.5, 6, 2.5, R(1, p, 1.25)),
    path('M6 15c2-1 4-1 6 0s4 1 6 0'),
  ],
  'margarine-tub': (p) => [
    rect(3, 8, 18, 3.5, R(1.25, p, 1.75)),
    path('M4.5 11.5L6 18a2 2 0 0 0 2 1.5h8a2 2 0 0 0 2-1.5l1.5-6.5'),
    path('M7 8c1-3 4-3.5 5-1.5 1-1 3.5-.5 5 1.5'),
  ],
  'pain-au-chocolat': (p) => [
    path('M3 12.5C3 10 4.5 9 8 9S13 10 13 12.5L13 16C13 18.5 11.5 19.5 8 19.5S3 18.5 3 16Z'),
    path('M5.94 9.16L12 5C16.5 4 21 5.5 21 8.5L21 12.5L13 16.5'),
    round(6.5, 14.5, 1, p),
    round(10, 14.5, 1, p),
    path('M12.5 8.5L16 10.5'),
    path('M16 7.5L19 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'chicken-nugget': P(5, ['pop'], pop(ALL, [12.41, 12.23], 0.1)),
  'rib-rack': P(7, ['rattle'], rattle(ALL, [12, 12.13], 0.8)),
  popover: P(3, ['pop'], pop([1, 2], [12.23, 14], 0.1)),
  'vinegar-bottle': P(3, ['swing'], swing(ALL, [12, 21], 6)),
  'margarine-tub': P(3, ['press'], press(ALL, [12, 19.5], 1)),
  'pain-au-chocolat': P(6, ['press'], press(ALL, [12, 19.5], 1)),
}
