// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  dustpan: 'home',
  'hand-brush': 'home',
  'scrub-brush': 'home',
  'toilet-brush': 'home',
  'microfiber-cloth': 'home',
  'steel-wool': 'home',
  'wringer-trolley': 'home',
}

export const recipes: Record<string, Recipe> = {
  dustpan: (p) => [
    path('M3.5 20.5L6.5 12h11l3 8.5z'),
    rect(10.5, 2.5, 3.5, 9.5, R(1.7, p, 1.75)),
    path('M4.8 17L19.2 17'),
  ],
  'hand-brush': (p) => [
    rect(2.5, 6, 12.5, 4.5, R(2, p, 2.25)),
    rect(15, 7, 6.5, 2.5, R(1.2, p, 1.25)),
    poly(
      [
        [4, 10.5],
        [13.5, 10.5],
        [15, 18],
        [2.5, 18],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7 13L6.3 18'),
    path('M10.5 13L11.2 18'),
  ],
  'scrub-brush': (p) => [
    rect(2.5, 11, 19, 4.5, R(2, p, 2.25)),
    path('M6 11C6 2.5 18 2.5 18 11'),
    path('M5 15.5L4.5 19.5'),
    path('M8.5 15.5L8.3 19.5'),
    path('M12 15.5L12 19.5'),
    path('M15.5 15.5L15.7 19.5'),
    path('M19 15.5L19.5 19.5'),
  ],
  'toilet-brush': (p) => [
    path('M7 3L7 11.5'),
    rect(4.5, 11.5, 5, 9.5, R(2.5, p, 2.5)),
    path('M4.5 14L2.8 14M4.5 16.5L2.5 16.5M4.5 19L2.8 19M9.5 14L11.2 14M9.5 16.5L11.5 16.5M9.5 19L11.2 19'),
    poly(
      [
        [13.5, 11],
        [21.5, 11],
        [20.5, 21],
        [14.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M13.85 14.5L21.15 14.5'),
  ],
  'microfiber-cloth': () => [
    path(
      'M3.5 8.5C6.5 7 8.5 9.5 11 8.5S14.5 7.5 15.5 8C14.5 11 16 13 15.5 16L11 21C8.5 20 6.5 22 3.5 21C4.5 18 3 16.5 3.5 14.5S3 10.5 3.5 8.5Z',
    ),
    path('M15.5 16C13 15.5 10.5 16 11 21'),
    path(
      'M18.7 2.7C19 4.7 19.6 5.4 21.4 5.7C19.6 6 19 6.7 18.7 8.7C18.4 6.7 17.8 6 16 5.7C17.8 5.4 18.4 4.7 18.7 2.7Z',
    ),
  ],
  'steel-wool': () => [
    path('M4 14C1 10 4.5 5 10 5S19 10 16 14S6 17 7 12.5S14 6 18 8.5S22 16.5 17 18.5S8 18.5 9 15.5S14 11.5 17 12.5'),
    path('M6 17.5C8 20 13 20 16.25 18.77'),
  ],
  'wringer-trolley': (p) => [
    poly(
      [
        [3, 9.5],
        [17, 9.5],
        [15.5, 18],
        [4.5, 18],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(10, 5.5, 8, 4, R(1, p, 2)),
    path('M17 5.5L21.5 2.5'),
    round(6.5, 20, 1.5, p),
    round(13.5, 20, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  dustpan: P(3, ['swing'], swing(ALL, [12, 20.5], 6)),
  'hand-brush': P(5, ['rattle'], rattle(ALL, [12, 12], 1)),
  'scrub-brush': P(7, ['rattle'], rattle(ALL, [12, 12.06], 1.2)),
  'toilet-brush': P(5, ['swing'], swing([0, 1, 2], [7, 3], 6)),
  'microfiber-cloth': P(3, ['flicker'], flicker(2, [18.7, 5.7])),
  'steel-wool': P(2, ['rattle'], rattle(ALL, [11.89, 12.29], 0.8)),
  'wringer-trolley': P(5, ['press'], swing(2, [17, 5.5], 25)),
}
