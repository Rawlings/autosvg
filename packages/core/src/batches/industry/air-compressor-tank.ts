// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'air-compressor-tank': 'industry',
  'air-hose-reel': 'industry',
  'blow-gun': 'industry',
  'dust-collector': 'industry',
  'fume-hood-arm': 'industry',
  'exhaust-stack': 'industry',
  headframe: 'industry',
  'mine-shaft-cage': 'industry',
  'ore-chunk': 'industry',
  'crystal-cluster': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'air-compressor-tank': (p) => [
    rect(2.5, 11.5, 19, 7, R(3.5, p, 3.5)),
    rect(6, 5.5, 6, 6, R(1, p, 3)),
    path('M4.5 8H6M12 8h1.5'),
    round(17, 6.5, 2.5, p),
    path('M17 9L17 11.5'),
    path('M7 18.5V21M17 18.5V21'),
  ],
  'air-hose-reel': (p) => [
    round(11, 10, 8, p),
    round(11, 10, 4.5, p),
    dot(11, 10),
    path('M19 10v8'),
    rect(17.5, 18, 3, 4, R(0.75, p, 1.5)),
    path('M11 18l-3 4M11 18l3 4'),
  ],
  'blow-gun': (p) => [
    poly(
      [
        [9.5, 6.5],
        [17.5, 6.5],
        [17.5, 10.5],
        [14.5, 10.5],
        [13.5, 19.5],
        [8.5, 19.5],
        [10.5, 10.5],
        [9.5, 10.5],
      ],
      [1.25, 1.25, 1.25, 1.25, 1.25, 1.25, 1.25, 1.25],
      p,
    ),
    path('M9.5 8.5L3.5 8.5'),
    path('M14.28 12.48L16.5 14.5'),
    path('M2.5 5L4.5 6.2M2.5 12L4.5 10.8M20 8.5L22 8.5'),
  ],
  'dust-collector': (p) => [
    poly(
      [
        [7, 7],
        [17, 7],
        [17, 12],
        [13.5, 18.5],
        [10.5, 18.5],
        [7, 12],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(10, 2.5, 4, 4.5, R(0.75, p, 2)),
    rect(2.5, 8, 4.5, 3.5, R(0.5, p, 1.75)),
    rect(8.5, 18.5, 7, 3, R(0.75, p, 1.5)),
    pline(
      [
        [17, 10],
        [21, 10],
        [21, 21.5],
      ],
      [0, 1.5, 0],
      p,
    ),
  ],
  'fume-hood-arm': (p) => [
    pline(
      [
        [4, 21],
        [4, 12],
        [11, 5],
        [16.19, 7.66],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(4, 12, 1.5, p),
    round(11, 5, 1.5, p),
    poly(
      [
        [15, 8],
        [18.5, 7],
        [21.5, 15.5],
        [12, 16.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M15 19.5v2M18.5 19v2'),
    path('M2 21L7 21'),
  ],
  'exhaust-stack': (p) => [
    poly(
      [
        [5, 21],
        [6.5, 9],
        [11.5, 9],
        [13, 21],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    path('M6 13L12 13'),
    path('M2.5 21L21.5 21'),
    path('M10 6c0-2 2-3 3.5-2 1-2 4.5-1.5 4.5 1 2 0 3 1.5 2.5 3-.5 1-1.5 1.5-3 1.2'),
  ],
  headframe: (p) => [
    round(9, 6, 3.5, p),
    path('M6 21L6 7.94'),
    path('M12 7.94L12 21'),
    path('M11.73 3.81L20.5 21'),
    path('M6 12l6 5M12 12l-6 5'),
    path('M2.5 21L20.5 21'),
  ],
  'mine-shaft-cage': (p) => [
    path('M12 2L12 4.12'),
    pline(
      [
        [6.29, 8.79],
        [12, 4],
        [17.71, 8.79],
      ],
      [0, 0.5, 0],
      p,
    ),
    rect(6, 8.5, 12, 13, R(1, p, 6)),
    path('M10 8.5v13M14 8.5v13'),
    path('M6 15L18 15'),
  ],
  'ore-chunk': (p) => [
    poly(
      [
        [3, 14],
        [6, 7],
        [12, 4],
        [18, 6.5],
        [21, 13],
        [17, 20],
        [7, 20],
      ],
      [1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [6, 7],
        [10, 11],
        [8.5, 15],
        [3.13, 13.99],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [10, 11],
        [16, 10],
        [18, 6.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    pline(
      [
        [16, 10],
        [17, 15],
        [20.87, 12.99],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M8.43 15L17.14 15'),
  ],
  'crystal-cluster': (p) => [
    poly(
      [
        [9, 20.5],
        [9, 6.5],
        [12, 2.5],
        [15, 6.5],
        [15, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [9, 20.5],
        [6, 19],
        [3, 11.5],
        [4, 8.5],
        [7, 9.5],
        [9, 14],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [15, 20.5],
        [18, 19],
        [21, 11.5],
        [20, 8.5],
        [17, 9.5],
        [15, 14],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M3 21L21 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'air-compressor-tank': P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'air-hose-reel': P(6, ['swing'], swing([1, 2], [11, 10], 45)),
  'blow-gun': P(4, ['rattle'], rattle(3, [22, 8.5], 1.2)),
  'dust-collector': P(5, ['rattle'], rattle(ALL, [11.75, 21.5], 0.8)),
  'fume-hood-arm': P(6, ['lift'], lift(4, [16.75, 20.25], -1.5)),
  'exhaust-stack': P(4, ['lift'], lift(3, [15.31, 6.03], -1.2)),
  headframe: P(6, ['swing'], swing(0, [9, 6], 60)),
  'mine-shaft-cage': P(5, ['lift'], lift(ALL, [12, 11.75], 1)),
  'ore-chunk': P(5, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'crystal-cluster': P(4, ['flicker'], flicker(0, [12, 20.5])),
}
