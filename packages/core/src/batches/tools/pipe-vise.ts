// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pipe-vise': 'tools',
  'pipe-threader': 'tools',
  'hydro-jetter': 'tools',
  'sewer-camera': 'tools',
  'leak-detector': 'tools',
  'freeze-kit': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'pipe-vise': (p) => [
    path('M2.5 11L21.5 11'),
    path('M2.5 15.5L21.5 15.5'),
    path('M8.5 7L15.5 7L15.5 11L13.75 9.5L12 11L10.25 9.5L8.5 11Z'),
    path('M8.5 19L8.5 15.5L10.25 17L12 15.5L13.75 17L15.5 15.5L15.5 19Z'),
    pline(
      [
        [5.5, 11],
        [5.5, 4.5],
        [18.5, 4.5],
        [18.5, 11],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M12 7L12 2.5M9 2.5L15 2.5'),
    rect(3, 19, 18, 2.5, R(1, p, 1.25)),
  ],
  'pipe-threader': (p) => [
    rect(9, 10, 12.5, 6, R(2, p, 3)),
    path('M9 13L6.5 13'),
    rect(2.5, 11, 4, 4, R(1.5, p, 2)),
    pline(
      [
        [12, 10],
        [12, 3],
        [18.5, 3],
        [18.5, 10],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 6L18.5 5M12 8.5L18.5 7.5'),
    path('M12 16L12 21.5M18.5 16L18.5 21.5'),
  ],
  'hydro-jetter': () => [
    path('M2.5 3.5L21.5 3.5'),
    path('M2.5 20.5L21.5 20.5'),
    path('M2.5 12L13 12'),
    path('M13 9L17 9C19.5 9 21.5 10.5 21.5 12S19.5 15 17 15L13 15Z'),
    path('M13 9L9 6.5'),
    path('M13 15L9 17.5'),
    path('M7 10L4.5 8'),
    path('M7 14L4.5 16'),
  ],
  'sewer-camera': (p) => [
    path('M2.5 3L21.5 3'),
    path('M2.5 21L21.5 21'),
    round(15, 12, 6, p),
    round(15, 12, 2, p),
    dot(15, 8),
    dot(15, 16),
    dot(11, 12),
    dot(19, 12),
    path('M3.5 12L9 12'),
    path('M3.5 10L3.5 14M6.5 10L6.5 14'),
  ],
  'leak-detector': (p) => [
    round(10, 10, 7.5, p),
    path('M15.3 15.3L21 21'),
    path('M10 6C10 6 7 9.2 7 11A3 3 0 0 0 13 11C13 9.2 10 6 10 6Z'),
  ],
  'freeze-kit': (p) => [
    path('M2.5 15L7 15'),
    path('M17 15L21.5 15'),
    path('M2.5 19L7 19'),
    path('M17 19L21.5 19'),
    rect(7, 13, 10, 8, R(2, p, 4)),
    path('M12 2.5L12 10.5'),
    path('M8.5 4.5L15.5 8.5'),
    path('M8.5 8.5L15.5 4.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pipe-vise': P(7, ['press'], press([2, 5], [12, 2.5], 1)),
  'pipe-threader': P(6, ['swing'], swing([0, 1, 2], [15, 13], 8)),
  'hydro-jetter': P(8, ['stagger'], ...stagger([4, 5, 6, 7], { x: -1, y: 0 })),
  'sewer-camera': P(10, ['rattle'], rattle([2, 3, 4, 5, 6, 7, 8, 9], [12.25, 12], 0.8)),
  'leak-detector': P(3, ['swing'], swing(ALL, [10, 10], 10)),
  'freeze-kit': P(8, ['pop'], pop([5, 6, 7], [12, 6.5], 0.1)),
}
