// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'street-view-figure': 'places',
  'traffic-jam': 'places',
  roundabout: 'places',
  intersection: 'places',
  drawbridge: 'places',
  'dam-wall': 'places',
  'harbor-marina': 'places',
  'ferry-terminal': 'places',
  'taxi-stand': 'places',
}

export const recipes: Record<string, Recipe> = {
  'street-view-figure': (p) => [
    round(12, 5.5, 2.5, p),
    path('M9.5 17L9.5 14L8 14L8 11.5C8 9.7 9.5 9 12 9S16 9.7 16 11.5L16 14L14.5 14L14.5 17Z'),
    path(
      'M6.5 16C4.5 16.5 3.5 17.5 3.5 18.5C3.5 20.2 7.3 21.5 12 21.5S20.5 20.2 20.5 18.5C20.5 17.5 19.5 16.5 17.5 16',
    ),
  ],
  'traffic-jam': (p) => [
    poly(
      [
        [3, 10.5],
        [3, 7.5],
        [4.5, 7.5],
        [6, 3.5],
        [8.5, 3.5],
        [10, 7.5],
        [11, 7.5],
        [11, 10.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [13, 10.5],
        [13, 7.5],
        [14, 7.5],
        [15.5, 3.5],
        [18, 3.5],
        [19.5, 7.5],
        [21, 7.5],
        [21, 10.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [6, 16.5],
        [8, 13],
        [16, 13],
        [18, 16.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    rect(4.5, 16.5, 15, 4.5, R(1.5, p, 2.25)),
    dot(8, 19),
    dot(16, 19),
  ],
  roundabout: (p) => [
    round(12, 12, 4, p),
    path('M12 16L12 21.5'),
    path('M12 8L12 3M9.5 5.5L12 3L14.5 5.5'),
    path('M16 12L21.5 12M19 9.5L21.5 12L19 14.5'),
    path('M8 12L2.5 12M5 9.5L2.5 12L5 14.5'),
  ],
  intersection: (p) => [
    pline(
      [
        [8, 3],
        [8, 8],
        [3, 8],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [16, 3],
        [16, 8],
        [21, 8],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [3, 16],
        [8, 16],
        [8, 21],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [21, 16],
        [16, 16],
        [16, 21],
      ],
      [0, 2, 0],
      p,
    ),
    path('M12 3v3M12 18v3M3 12h3M18 12h3'),
  ],
  drawbridge: (p) => [
    rect(4.5, 3.5, 3, 13.5, R(1, p, 1.5)),
    rect(16.5, 3.5, 3, 13.5, R(1, p, 1.5)),
    path('M7.5 12.5L11 7.5'),
    path('M16.5 12.5L13 7.5'),
    path('M2.5 12.5L4.5 12.5M19.5 12.5L21.5 12.5'),
    path('M3 19.5C4.5 18.3 6 18.3 7.5 19.5S10.5 20.7 12 19.5S15 18.3 16.5 19.5S19.5 20.7 21 19.5'),
  ],
  'dam-wall': (p) => [
    poly(
      [
        [10, 4],
        [13.5, 4],
        [19, 20],
        [10, 20],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3 8C4.2 7 5.3 7 6.5 8S8.8 9 10 8'),
    path('M3 13C4.2 12 5.3 12 6.5 13S8.8 14 10 13'),
    path('M3 18C4.2 17 5.3 17 6.5 18S8.8 19 10 18'),
    path('M18.41 20L21.5 20'),
  ],
  'harbor-marina': (p) => [
    path('M9 3L9 14'),
    poly(
      [
        [9, 3],
        [15, 12],
        [9, 12],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M3 14L18 14L16 17.5L5 17.5Z'),
    path('M20 10L20 20M18.5 10L21.5 10'),
    path('M3 20.5C4.5 19.5 6 19.5 7.5 20.5S10.5 21.5 12 20.5S15 19.5 16.5 20.5'),
  ],
  'ferry-terminal': (p) => [
    pline(
      [
        [3, 7],
        [12, 3],
        [21, 7],
      ],
      [0, 0.5, 0],
      p,
    ),
    rect(8.5, 9, 7, 4, R(1, p, 2)),
    path('M4.5 13L19.5 13L17.5 17.5L6.5 17.5Z'),
    path('M3 20.5C4.5 19.3 6 19.3 7.5 20.5S10.5 21.7 12 20.5S15 19.3 16.5 20.5S19.5 21.7 21 20.5'),
  ],
  'taxi-stand': (p) => [
    rect(3, 3, 7.5, 6.5, R(1, p, 3.25)),
    path('M5 5L8.5 5M6.75 5L6.75 7.5'),
    path('M6.75 9.5L6.75 21'),
    path('M11 15.5L12.5 11.5L18.5 11.5L20 15.5'),
    rect(10, 15.5, 11, 4, R(1, p, 2)),
    path('M12 19.5L12 21M19 19.5L19 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'street-view-figure': P(3, ['land'], lift([0, 1], [12, 17], 1.2)),
  'traffic-jam': P(6, ['crawl'], lift(0, [7, 7], 0.8), lift(1, [17, 7], -0.8)),
  roundabout: P(5, ['circulate'], swing(ALL, [12, 12.25], 6)),
  intersection: P(5, ['cross'], pop(4, [12, 12], 0.1)),
  drawbridge: P(6, ['raise'], swing(2, [7.5, 12.5], -12), swing(3, [16.5, 12.5], 12)),
  'dam-wall': P(5, ['slosh'], lift([1, 2, 3], [6.5, 13], 1)),
  'harbor-marina': P(5, ['bob'], lift([0, 1, 2], [10.5, 10.25], 0.8)),
  'ferry-terminal': P(4, ['dock'], lift([1, 2], [12, 13.25], 0.8)),
  'taxi-stand': P(6, ['arrive'], lift([3, 4, 5], [15.5, 16.25], 1)),
}
