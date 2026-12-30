// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  planisphere: 'science',
  'star-chart': 'science',
  'equatorial-mount': 'science',
  'telescope-eyepiece': 'science',
  'finder-scope': 'science',
  'star-diagonal': 'science',
  'astro-camera': 'science',
  'celestial-globe': 'science',
  'quadrant-instrument': 'science',
  octant: 'science',
}

export const recipes: Record<string, Recipe> = {
  planisphere: (p) => [
    round(12, 12, 9.5, p),
    path('M5.5 14C5.5 9.5 8.5 7 12 7S18.5 9.5 18.5 14C14.5 17 9.5 17 5.5 14Z'),
    dot(9, 12.5),
    dot(12.5, 10.5),
    dot(15, 13),
  ],
  'star-chart': (p) => [
    rect(2.5, 3, 19, 18, R(2.5, p, 9)),
    path('M5.65 7.15L9 9.5L11 12.5L17.5 11L18 16L12 17L10.65 12.15'),
    dot(6, 7.5),
    dot(9, 9.5),
    dot(17.5, 11),
    dot(18, 16),
    dot(12, 17),
    dot(11, 12.5),
  ],
  'equatorial-mount': (p) => [
    path('M4.5 17L18.65 5.86'),
    poly(
      [
        [2.13, 16.02],
        [5.68, 13.25],
        [9.37, 17.98],
        [5.82, 20.75],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [9.29, 9.98],
        [14.02, 6.29],
        [17.71, 11.02],
        [12.98, 14.71],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M16.5 3.5L21.5 9'),
    path('M13.5 13L13.5 21'),
    path('M8.5 21L18.5 21'),
  ],
  'telescope-eyepiece': (p) => [
    rect(7, 2.5, 10, 4, R(1.5, p, 2)),
    rect(5.5, 6.5, 13, 8, R(1.5, p, 4)),
    rect(8.5, 14.5, 7, 7, R(1, p, 3.5)),
    path('M5.5 10.5L18.5 10.5'),
  ],
  'finder-scope': (p) => [
    poly(
      [
        [8, 4.5],
        [21.5, 3],
        [21.5, 11],
        [8, 9.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(2.5, 5.5, 5.5, 3, R(0.8, p, 1.5)),
    path('M11 9.84L11 15.5'),
    path('M17 10.5L17 15.5'),
    rect(4.5, 15.5, 17, 6, R(2, p, 3)),
  ],
  'star-diagonal': (p) => [
    poly(
      [
        [4.5, 6],
        [13.5, 6],
        [19.5, 12],
        [19.5, 15],
        [10.5, 15],
        [4.5, 9],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(6, 2.5, 6, 3.5, R(0.8, p, 1.75)),
    rect(12.5, 15, 5.5, 6.5, R(0.8, p, 2.75)),
  ],
  'astro-camera': (p) => [
    poly(
      [
        [2.5, 9],
        [6, 9],
        [7.5, 6.5],
        [12.5, 6.5],
        [14, 9],
        [18, 9],
        [18, 21],
        [2.5, 21],
      ],
      [2, 2, 2, 2, 2, 2, 2, 2],
      p,
    ),
    round(10, 15, 3.5, p),
    path(
      'M18.5 2.5C18.8 4.2 19.5 4.9 21.2 5.2C19.5 5.5 18.8 6.2 18.5 7.9C18.2 6.2 17.5 5.5 15.8 5.2C17.5 4.9 18.2 4.2 18.5 2.5Z',
    ),
  ],
  'celestial-globe': (p) => [
    round(11, 9.5, 7, p),
    path('M4 9.5C7 12 15 12 18 9.5'),
    dot(8.5, 6.5),
    dot(13.5, 5.5),
    dot(12, 13.5),
    path('M18.5 4C21.5 9 20 18 11 18.5'),
    path('M11 18.5L11 21.5'),
    path('M6.5 21.5L15.5 21.5'),
  ],
  'quadrant-instrument': (p) => [
    path('M4 3.5L20.5 3.5C20.5 13 13.5 20.5 4 20.5Z'),
    path('M4 3.5L14.17 13.25'),
    round(15, 14.5, 1.5, p),
    path('M4 9.5C7.3 9.5 10 6.8 10 3.5'),
  ],
  octant: (p) => [
    path('M12 3L3.5 18.5C8.5 21.5 15.5 21.5 20.5 18.5Z'),
    path('M12 3L15.5 20.5'),
    poly(
      [
        [13.52, 10.2],
        [16.98, 8.2],
        [18.48, 10.8],
        [15.02, 12.8],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(12, 4, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  planisphere: P(5, ['swing'], swing(ALL, [12, 12], 15)),
  'star-chart': P(8, ['pop'], pop([2, 3, 4, 5, 6, 7], [12, 12.25], 0.12)),
  'equatorial-mount': P(6, ['swing'], swing([0, 1, 2, 3], [13.5, 11.5], 12)),
  'telescope-eyepiece': P(4, ['press'], press(0, [12, 6.5], 0.8), lift([1, 3], [12, 10.5], 0.8)),
  'finder-scope': P(5, ['rattle'], rattle([0, 1], [12, 7], 0.8)),
  'star-diagonal': P(3, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'astro-camera': P(3, ['pop'], pop(2, [18.5, 5.2], 0.2), lift([0, 1], [10.25, 21], 0.8)),
  'celestial-globe': P(8, ['swing'], swing([0, 1, 2, 3, 4], [11, 9.5], 15)),
  'quadrant-instrument': P(4, ['swing'], swing([1, 2], [4, 3.5], 12)),
  octant: P(4, ['swing'], swing(1, [12, 3], 12)),
}
