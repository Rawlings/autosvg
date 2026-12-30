// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'gully-grate': 'industry',
  'soakaway-crate': 'industry',
  'drain-pipe-wye': 'industry',
  'pipe-saddle': 'industry',
  'backflow-preventer': 'industry',
  'pressure-reducing-valve': 'industry',
  'rain-barrel': 'industry',
  'well-pump': 'industry',
  'hand-pump': 'industry',
  'booster-pump': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'gully-grate': (p) => [round(12, 12, 8.5, p), path('M8.5 8L8.5 16'), path('M12 7L12 17'), path('M15.5 8L15.5 16')],
  'soakaway-crate': (p) => [
    poly(
      [
        [3, 8],
        [16, 8],
        [16, 20],
        [3, 20],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3.29 8.29L8 4L21 4L15.71 8.29'),
    path('M21 4L21 16L15.71 19.71'),
    path('M9.5 8L9.5 20'),
    path('M3 14L16 14'),
  ],
  'drain-pipe-wye': (p) => [
    poly(
      [
        [5.5, 4],
        [11, 4],
        [11, 10],
        [15, 6],
        [18.5, 9.5],
        [11, 17],
        [11, 20],
        [5.5, 20],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M4 4L12.5 4'),
    path('M4 20L12.5 20'),
    path('M13.8 4.8L19.7 10.7'),
  ],
  'pipe-saddle': (p) => [
    path('M2.5 19L5.5 19L5.5 12.5C5.5 8.5 8.4 6 12 6S18.5 8.5 18.5 12.5L18.5 19L21.5 19'),
    round(12, 15, 4, p),
  ],
  'backflow-preventer': (p) => [
    rect(5.5, 6, 13, 12, R(3, p, 6)),
    path('M2.5 12L5.5 12'),
    path('M18.5 12L21.5 12'),
    path('M8.5 12L13.5 12'),
    path('M11 9.5L13.5 12L11 14.5'),
    path('M15.5 9L15.5 15'),
  ],
  'pressure-reducing-valve': (p) => [
    rect(6, 13, 12, 7, R(2, p, 3.5)),
    path('M8.5 13L8.5 9.5C8.5 7.5 10 6.5 12 6.5S15.5 7.5 15.5 9.5L15.5 13'),
    path('M12 6.5L12 3'),
    path('M9.5 3L14.5 3'),
    path('M2.5 16.5L6 16.5'),
    path('M18 16.5L21.5 16.5'),
  ],
  'rain-barrel': () => [
    path('M7 8L17 8C19.3 11.5 19.3 17.5 17 21L7 21C4.7 17.5 4.7 11.5 7 8Z'),
    path('M5.61 11.5L18.39 11.5'),
    path('M5.61 17.5L18.39 17.5'),
    path('M8.5 2.5L8.5 4.5'),
    path('M12 3.5L12 5.5'),
    path('M15.5 2.5L15.5 4.5'),
  ],
  'well-pump': (p) => [
    pline(
      [
        [2.5, 6],
        [5.5, 6],
        [5.5, 21],
        [18.5, 21],
        [18.5, 6],
        [21.5, 6],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    rect(9.5, 10, 5, 8, R(2, p, 2.5)),
    pline(
      [
        [12, 10],
        [12, 3.5],
        [17, 3.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    path('M9.5 14L14.5 14'),
  ],
  'hand-pump': (p) => [
    rect(8.5, 10, 5, 11, R(1, p, 2.5)),
    path('M7.5 10L14.5 10'),
    path('M11 10L11 6'),
    pline(
      [
        [7, 3.5],
        [11, 6],
        [16, 8],
        [20.5, 14.5],
      ],
      [0, 3, 3, 0],
      p,
    ),
    pline(
      [
        [8.5, 13.5],
        [4.5, 13.5],
        [4.5, 15.5],
      ],
      [0, 1.5, 0],
      p,
    ),
    path('M6 21L16 21'),
    dot(4.5, 19),
  ],
  'booster-pump': (p) => [
    round(8, 13, 5, p),
    rect(13, 9, 8, 8, R(1.5, p, 4)),
    path('M16 9L16 17'),
    pline(
      [
        [8, 8],
        [8, 3.5],
        [13, 3.5],
      ],
      [0, 2, 0],
      p,
    ),
    path('M4 20.5L20 20.5'),
    path('M17 17L17 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'gully-grate': P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'soakaway-crate': P(5, ['drip'], press(ALL, [12, 20], 0.8)),
  'drain-pipe-wye': P(4, ['rattle'], rattle(ALL, [11.85, 12], 0.8)),
  'pipe-saddle': P(2, ['press'], press(0, [12, 19], 1)),
  'backflow-preventer': P(6, ['flow'], lift([3, 4], [11, 12], 1)),
  'pressure-reducing-valve': P(6, ['turn'], lift([2, 3], [12, 3], 1)),
  'rain-barrel': P(6, ['rain'], lift([3, 4, 5], [12, 5.5], 1)),
  'well-pump': P(4, ['pump'], lift([1, 3], [12, 14], 1)),
  'hand-pump': P(7, ['pump'], swing([2, 3], [11, 6], 12)),
  'booster-pump': P(6, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
}
