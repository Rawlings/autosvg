// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pattern-paper': 'tools',
  'measuring-gauge': 'tools',
  'needle-threader': 'tools',
  serger: 'tools',
  'embroidery-floss': 'tools',
  'cross-stitch-chart': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'pattern-paper': (p) => [
    rect(3, 3, 18, 5, R(2.5, p, 2.5)),
    path('M4.5 7.82L4.5 21L19.5 21L19.5 7.82'),
    path('M8 11.5L8 14M8 16.5L8 18L10 18M13 18L15 18M16.5 15.5L16.5 13.5M16 11C13 11 13 13 11 13'),
  ],
  'measuring-gauge': (p) => [
    rect(2.5, 9, 19, 6.5, R(1.5, p, 3.25)),
    path('M6 9L6 12'),
    path('M10 9L10 12'),
    path('M18 9L18 12'),
    rect(12.5, 6.5, 3, 11.5, R(1.5, p, 1.5)),
  ],
  'needle-threader': (p) => [
    round(7.5, 16.5, 5, p),
    round(7.5, 16.5, 1.5, p),
    path('M11 13L13.5 6.5L20.5 3.5L17.5 10.5Z'),
  ],
  serger: (p) => [
    rect(2.5, 12.5, 19, 8.5, R(2, p, 4.25)),
    poly(
      [
        [4, 12.5],
        [5, 4],
        [7, 4],
        [8, 12.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [10, 12.5],
        [11, 4],
        [13, 4],
        [14, 12.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [16, 12.5],
        [17, 4],
        [19, 4],
        [20, 12.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(17, 17, 1.5, p),
    path('M6 16.75L11 16.75'),
  ],
  'embroidery-floss': (p) => [
    path('M9 7c0-6 6-6 6 0v10c0 6-6 6-6 0z'),
    rect(7, 6.5, 10, 3.5, R(1, p, 1.75)),
    rect(7, 14, 10, 3.5, R(1, p, 1.75)),
    path('M12 10L12 14'),
  ],
  'cross-stitch-chart': (p) => [
    rect(3, 3, 18, 18, R(2, p, 9)),
    path('M12 3L12 21'),
    path('M3 12L21 12'),
    path('M6 6l3 3M9 6L6 9M15 15l3 3M18 15l-3 3M15 6l3 3M18 6l-3 3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pattern-paper': P(3, ['draft'], lift(2, [12.25, 14.5], 1)),
  'measuring-gauge': P(5, ['slide'], lift(4, [14, 12.25], 0), ...stagger([4], { x: 2, y: 0 })),
  'needle-threader': P(3, ['thread'], press([0, 1, 2], [11.5, 12.5], 1)),
  serger: P(6, ['whir'], rattle([1, 2, 3], [12, 8.25], 0.8)),
  'embroidery-floss': P(4, ['unwind'], swing(ALL, [12, 12], 8)),
  'cross-stitch-chart': P(4, ['stitch'], pop(3, [12, 12], 0.12)),
}
