// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  treehouse: 'buildings',
  'mountain-hut': 'buildings',
  'picnic-shelter': 'buildings',
  'campsite-sign': 'buildings',
  'viewpoint-binocular': 'buildings',
  cairn: 'buildings',
  'summit-cross': 'buildings',
  footbridge: 'buildings',
  boardwalk: 'buildings',
}

export const recipes: Record<string, Recipe> = {
  treehouse: (p) => [
    path(
      'M8.5 16C5 16.5 2.5 14 3.5 11.5C2 8.5 4.5 5.5 7.5 6C8 2.5 13.5 1.5 15.5 4.5C19 3.8 21.5 7 20.5 9.5C22.5 12.5 20 16.5 15.5 16',
    ),
    poly(
      [
        [8, 10.5],
        [12, 7],
        [16, 10.5],
        [16, 16],
        [8, 16],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M10 16L10 21.5M14 16L14 21.5'),
    path('M10 19L14 19'),
  ],
  'mountain-hut': (p) => [
    path('M2.5 16L9 4L13 10.5L15.5 7L21.5 16'),
    poly(
      [
        [8, 14.5],
        [13, 11],
        [18, 14.5],
        [18, 20],
        [8, 20],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M11.5 20L11.5 16.5L14.5 16.5L14.5 20'),
  ],
  'picnic-shelter': (p) => [
    poly(
      [
        [2.5, 9.5],
        [12, 3.5],
        [21.5, 9.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M5 9L5 20.5'),
    path('M19 9L19 20.5'),
    path('M8 15L16 15'),
    path('M10 15L8.5 20.5'),
    path('M14 15L15.5 20.5'),
  ],
  'campsite-sign': (p) => [
    rect(3, 3.5, 18, 12, R(2, p, 6)),
    poly(
      [
        [7, 12.5],
        [12, 6.5],
        [17, 12.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M10.5 12.5L12 10L13.5 12.5'),
    path('M12 15.5L12 21.5'),
    path('M8 21.5L16 21.5'),
  ],
  'viewpoint-binocular': (p) => [
    rect(5, 3.5, 14, 8, R(4, p, 4)),
    round(9, 7.5, 2, p),
    round(15, 7.5, 2, p),
    path('M12 11.5L12 18.5'),
    path('M7 20.5C7 19 9.5 18.5 12 18.5S17 19 17 20.5Z'),
  ],
  cairn: (p) => [
    rect(4, 16.5, 16, 5, R(2.5, p, 2.5)),
    rect(6.5, 11.5, 11, 5, R(2.5, p, 2.5)),
    rect(8, 7, 8, 4.5, R(2.25, p, 2.25)),
    round(12, 5, 2, p),
  ],
  'summit-cross': () => [
    path('M2.5 21.5L9 13L12 15.5L14.5 12.5L21.5 21.5Z'),
    path('M12 15.5L12 3'),
    path('M8.5 6.5L15.5 6.5'),
  ],
  footbridge: () => [
    path('M2.5 17C7 10 17 10 21.5 17'),
    path('M2.5 12C7 5 17 5 21.5 12'),
    path('M2.5 12L2.5 17'),
    path('M8 7.5L8 12.5'),
    path('M16 7.5L16 12.5'),
    path('M21.5 12L21.5 17'),
  ],
  boardwalk: (p) => [
    poly(
      [
        [9, 3.5],
        [15, 3.5],
        [20.5, 21],
        [3.5, 21],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M8.06 6.5L15.94 6.5'),
    path('M6.8 10.5L17.2 10.5'),
    path('M5.23 15.5L18.77 15.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  treehouse: P(4, ['sway'], swing(ALL, [12.12, 21.5], 3)),
  'mountain-hut': P(3, ['rattle'], rattle([1, 2], [13, 20], 0.8)),
  'picnic-shelter': P(6, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'campsite-sign': P(5, ['rattle'], swing([0, 1, 2], [12, 15.5], 5)),
  'viewpoint-binocular': P(5, ['scan'], rattle([0, 1, 2], [12, 7.5], 1.2)),
  cairn: P(4, ['wobble'], swing(3, [12, 7], 10)),
  'summit-cross': P(3, ['rattle'], rattle([1, 2], [12, 15.5], 0.8)),
  footbridge: P(6, ['bounce'], press([0, 1, 3, 4], [12, 11.88], 1)),
  boardwalk: P(4, ['walk'], ...stagger([1, 2, 3], { x: 0, y: 1 })),
}
