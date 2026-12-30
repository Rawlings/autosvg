// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pegboard-tool-wall': 'industry',
  'parts-organizer': 'industry',
  'rolling-tool-chest': 'industry',
  'jobsite-toolbox': 'industry',
  'tool-bag': 'industry',
  'tool-holster': 'industry',
  'drill-bit-index': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'pegboard-tool-wall': (p) => [
    rect(2.5, 3, 19, 18, R(2.5, p, 9)),
    rect(5.5, 6, 6, 3, R(1, p, 1.5)),
    path('M8.5 9L8.5 14.5'),
    round(16, 8.5, 2.5, p),
    path('M16 11L16 14.5'),
    dot(8, 17.5),
    dot(12, 17.5),
    dot(16, 17.5),
  ],
  'parts-organizer': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    path('M3 9L21 9'),
    path('M3 15L21 15'),
    path('M12 3L12 21'),
    path('M6.5 6L8.5 6M15.5 6L17.5 6M6.5 12L8.5 12M15.5 12L17.5 12M6.5 18L8.5 18M15.5 18L17.5 18'),
  ],
  'rolling-tool-chest': (p) => [
    rect(4, 3, 16, 15, R(2, p, 7.5)),
    path('M4 8L20 8'),
    path('M4 13L20 13'),
    path('M10 5.5L14 5.5M10 10.5L14 10.5M10 15.5L14 15.5'),
    round(7, 20, 1.5, p),
    round(17, 20, 1.5, p),
  ],
  'jobsite-toolbox': (p) => [
    rect(2.5, 7, 19, 11, R(2, p, 5.5)),
    path('M2.5 11L21.5 11'),
    path('M8 7L8 4.5L16 4.5L16 7'),
    path('M7.5 11L7.5 14M16.5 11L16.5 14'),
    path('M5 18L5 20M19 18L19 20'),
  ],
  'tool-bag': () => [
    path('M2.5 12L21.5 12L20 19C19.7 20.2 19 21 17.5 21L6.5 21C5 21 4.3 20.2 4 19Z'),
    path('M8 12L8 10.5C8 5.5 16 5.5 16 10.5L16 12'),
    path('M4.5 12L4.5 7L6 6L6 3.5M19.5 12L19.5 7L17.5 5.5L17.5 3'),
    path('M9 16.5L15 16.5'),
  ],
  'tool-holster': (p) => [
    rect(2.5, 9, 19, 3.5, R(0.5, p, 1.75)),
    path('M6 12.5L6 17C6 19.5 8.5 21 12 21S18 19.5 18 17L18 12.5'),
    path('M9 9L9 6'),
    rect(7.5, 2.5, 3, 3.5, R(1, p, 1.5)),
    path('M15 9L15 3.5M13 3.5L17 3.5'),
  ],
  'drill-bit-index': (p) => [
    rect(3, 15, 18, 6, R(1.5, p, 3)),
    poly(
      [
        [5, 15],
        [5, 11],
        [6.5, 9],
        [8, 11],
        [8, 15],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [10.5, 15],
        [10.5, 7.5],
        [12, 5.5],
        [13.5, 7.5],
        [13.5, 15],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [16, 15],
        [16, 4.5],
        [17.5, 2.5],
        [19, 4.5],
        [19, 15],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pegboard-tool-wall': P(8, ['swing'], swing([3, 4], [16, 6], 10)),
  'parts-organizer': P(5, ['press'], press(4, [12, 12], 0.9)),
  'rolling-tool-chest': P(6, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
  'jobsite-toolbox': P(5, ['bounce'], lift(ALL, [12, 20], 1)),
  'tool-bag': P(4, ['swing'], swing(ALL, [12, 3], 8)),
  'tool-holster': P(5, ['bounce'], lift([2, 3, 4], [12.25, 9], 1.5)),
  'drill-bit-index': P(4, ['stagger'], pop([1, 2, 3], [12, 15], 0.1)),
}
