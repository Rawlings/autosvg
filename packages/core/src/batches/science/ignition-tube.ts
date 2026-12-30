// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ignition-tube': 'science',
  'kipp-apparatus': 'science',
  'liebig-condenser': 'science',
  'vigreux-column': 'science',
  'vacuum-trap': 'science',
  'drying-tube': 'science',
  bubbler: 'science',
  'mortar-grinder': 'science',
  'ball-mill': 'science',
}

export const recipes: Record<string, Recipe> = {
  'ignition-tube': () => [
    path('M14.06 3.2L9.46 7.79C8.26 8.99 8.26 10.83 9.46 12.04S12.51 13.24 13.71 12.04L18.3 7.44'),
    path('M13.35 2.49L19.01 8.15'),
    path(
      'M8.5 14C8.8 15.8 11 16.5 11 18.8C11 20.4 9.8 21.5 8 21.5S5 20.4 5 18.8C5 17.8 5.5 17 6.2 16.5C6.2 17.3 6.6 17.8 7.2 18C6.8 16.5 7.5 15 8.5 14Z',
    ),
  ],
  'kipp-apparatus': () => [
    path(
      'M9 2.5L13 2.5L13 3.5C14.5 4 15.5 5.1 15.5 6.5S14.5 9 13 9.5L13 10.5C15 10.9 16.5 12.3 16.5 14S15 17 13 17.5C16 18 18 19.5 18 21.5L4 21.5C4 19.5 6 18 9 17.5C7 17 5.5 15.7 5.5 14S7 11 9 10.5L9 9.5C7.5 9 6.5 7.9 6.5 6.5S7.5 4 9 3.5Z',
    ),
    path('M16.5 14L20 14'),
    path('M20 12L20 16'),
  ],
  'liebig-condenser': (p) => [
    poly(
      [
        [13.41, 4.93],
        [19.07, 10.59],
        [10.59, 19.07],
        [4.93, 13.41],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M19.07 4.93L4.93 19.07'),
    path('M8.82 3.87L11.65 6.7'),
    path('M12.35 17.3L15.18 20.13'),
  ],
  'vigreux-column': () => [
    path('M8 2.5L8 7L11 8.5L8 10L8 15L11 16.5L8 18L8 21.5'),
    path('M16 2.5L16 10.5L13 12L16 13.5L16 18.5L13 20L16 21.5'),
    path('M6 2.5L18 2.5'),
    path('M6 21.5L18 21.5'),
  ],
  'vacuum-trap': (p) => [
    path('M6 8h12v10a3.5 3.5 0 0 1-3.5 3.5h-5A3.5 3.5 0 0 1 6 18z'),
    rect(5, 5.5, 14, 2.5, R(1, p, 1.25)),
    path('M9.5 5.5V3.5H3'),
    path('M15 5.5v-2h6'),
    path('M9.5 8L9.5 15'),
  ],
  'drying-tube': (p) => [
    round(9.5, 12, 5, p),
    path('M8 7.2L8 6.5C8 4.3 9.8 3 12 3L20.5 3M11 7.2C11 6.6 11.4 6 12.2 6L20.5 6'),
    path('M8 16.8L8 21.5M11 16.8L11 21.5'),
    dot(8, 13.5),
    dot(11.5, 13),
    dot(9.5, 10.5),
  ],
  bubbler: (p) => [
    path('M7 7L17 7L17 18.5C17 20.2 15.7 21.5 14 21.5L10 21.5C8.3 21.5 7 20.2 7 18.5Z'),
    path('M3.5 3.5L10 3.5L10 17.5'),
    path('M17 9.5L21 9.5'),
    path('M10 12L17 12'),
    round(13, 17, 1.5, p),
    dot(14.5, 14.5),
  ],
  'mortar-grinder': () => [
    path('M3.5 11L20.5 11C20.5 16 16.7 19 12 19S3.5 16 3.5 11Z'),
    path('M8.5 21L15.5 21'),
    path('M13 11L17.5 4C18.5 2.5 21 4 20 5.7L16.5 11'),
  ],
  'ball-mill': (p) => [
    round(12, 10, 7.5, p),
    round(6.5, 18.5, 2.5, p),
    round(17.5, 18.5, 2.5, p),
    round(10, 13, 2, p),
    round(14.5, 11.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ignition-tube': P(3, ['flicker'], flicker(2, [8, 21.5])),
  'kipp-apparatus': P(3, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'liebig-condenser': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'vigreux-column': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'vacuum-trap': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'drying-tube': P(6, ['pop'], pop(0, [9.5, 12], 0.1)),
  bubbler: P(6, ['stagger'], ...stagger([4, 5], { x: 0, y: -1.5 })),
  'mortar-grinder': P(3, ['swing'], swing(2, [12, 12.5], -10)),
  'ball-mill': P(5, ['swing'], swing([3, 4], [12, 10], 30)),
}
