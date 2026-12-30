// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'milestone-marker': 'places',
  'lookout-tower': 'places',
  'city-skyline': 'places',
  'village-houses': 'places',
  farmstead: 'places',
  'park-fountain': 'places',
  'museum-building': 'places',
  'theater-building': 'places',
  'cinema-building': 'places',
  'library-steps': 'places',
}

export const recipes: Record<string, Recipe> = {
  'milestone-marker': () => [
    path('M7 20.5L7 9.5C7 6 9.2 3.5 12 3.5S17 6 17 9.5L17 20.5'),
    path('M7 10L17 10'),
    path('M10.5 14.5L12 13.5L12 17.5'),
    path('M4 20.5L20 20.5'),
  ],
  'lookout-tower': (p) => [
    poly(
      [
        [5, 7],
        [12, 3],
        [19, 7],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    rect(7.5, 7, 9, 6, 0),
    path('M9 13L6 21'),
    path('M15 13L18 21'),
    path('M7.5 17.2L16.5 17.2'),
  ],
  'city-skyline': () => [
    path('M3.5 20.5L3.5 10.5L8.5 10.5L8.5 3.5L15.5 3.5L15.5 9.5L20.5 9.5L20.5 20.5'),
    path('M3.5 20.5L20.5 20.5'),
    path('M8.5 20.5L8.5 10.5M15.5 20.5L15.5 9.5'),
    path('M11 7.5L13 7.5M11 11.5L13 11.5M11 15.5L13 15.5'),
  ],
  'village-houses': (p) => [
    poly(
      [
        [2.5, 11],
        [6, 7.5],
        [9.5, 11],
        [9.5, 20.5],
        [2.5, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [9.5, 8],
        [14, 3.5],
        [18.5, 8],
        [18.5, 20.5],
        [9.5, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [18.5, 14],
        [20, 12.5],
        [21.5, 14],
        [21.5, 20.5],
        [18.5, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12.5 20.5L12.5 16.5L15.5 16.5L15.5 20.5'),
  ],
  farmstead: (p) => [
    poly(
      [
        [3, 20.5],
        [3, 10.5],
        [5, 6],
        [9, 3.5],
        [13, 6],
        [15, 10.5],
        [15, 20.5],
      ],
      [0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M15 20.5L15 8C15 4 21 4 21 8L21 20.5Z'),
    path('M7 20.5L7 14.5L11 14.5L11 20.5'),
    path('M15 10L21 10'),
  ],
  'park-fountain': () => [
    path('M3 15.5L21 15.5C20.5 19 17.5 21 12 21S3.5 19 3 15.5Z'),
    path('M12 15.5L12 8'),
    path('M12 8C12 5 10 3.5 8 3.5S4.5 5.5 4.5 8'),
    path('M12 8C12 5 14 3.5 16 3.5S19.5 5.5 19.5 8'),
  ],
  'museum-building': (p) => [
    poly(
      [
        [3, 8.5],
        [12, 3],
        [21, 8.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M6 11.5L6 17.5M10 11.5L10 17.5M14 11.5L14 17.5M18 11.5L18 17.5'),
    path('M4 17.5L20 17.5'),
    path('M2.8 21L21.2 21'),
  ],
  'theater-building': (p) => [
    poly(
      [
        [3, 8],
        [12, 3],
        [21, 8],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    rect(4.5, 8, 15, 13, 0),
    path('M12 8C12 12.5 9 16 4.5 16.5'),
    path('M12 8C12 12.5 15 16 19.5 16.5'),
    path('M4.5 18.5L19.5 18.5'),
  ],
  'cinema-building': (p) => [
    pline(
      [
        [5, 9],
        [5, 3],
        [19, 3],
        [19, 9],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    rect(3, 9, 18, 4.5, R(1, p, 2.25)),
    path('M4.5 13.5L4.5 21'),
    path('M19.5 13.5L19.5 21'),
    path('M9 21L9 16.5L15 16.5L15 21'),
    poly(
      [
        [10.5, 4.5],
        [14.5, 6],
        [10.5, 7.5],
      ],
      [0.3, 0.3, 0.3],
      p,
    ),
  ],
  'library-steps': () => [
    path('M12 5.5C10 3.5 7 3.5 5 4L5 12C7 11.5 10 11.5 12 13.5C14 11.5 17 11.5 19 12L19 4C17 3.5 14 3.5 12 5.5Z'),
    path('M12 5.5L12 13.5'),
    path('M2.5 21L2.5 18.5L6 18.5L6 16L18 16L18 18.5L21.5 18.5L21.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'milestone-marker': P(4, ['settle'], press(ALL, [12, 20.5], 0.8)),
  'lookout-tower': P(5, ['scan'], swing(ALL, [12, 21], 3)),
  'city-skyline': P(4, ['rise'], lift(0, [12, 20.5], 1)),
  'village-houses': P(4, ['pop'], pop([1, 3], [14, 20.5], 0.08)),
  farmstead: P(4, ['settle'], press(ALL, [12, 20.5], 0.8)),
  'park-fountain': P(4, ['spray'], pop([2, 3], [12, 8], 0.15)),
  'museum-building': P(4, ['rise'], lift(0, [12, 5.79], 1)),
  'theater-building': P(5, ['reveal'], pop([2, 3], [12, 8], 0.08)),
  'cinema-building': P(6, ['marquee'], pop(5, [12.22, 6], 0.2)),
  'library-steps': P(3, ['settle'], press([0, 1], [12, 13.5], 1)),
}
