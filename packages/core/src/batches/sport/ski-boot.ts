// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ski-boot': 'sport',
  'ski-helmet': 'sport',
  'cross-country-ski': 'sport',
  'ski-jump': 'sport',
  'snowboard-boot': 'sport',
  'snowboard-binding': 'sport',
  crampon: 'sport',
  'ice-axe': 'sport',
  bobsled: 'sport',
}

export const recipes: Record<string, Recipe> = {
  'ski-boot': (p) => [
    poly(
      [
        [4.5, 3],
        [12, 3],
        [12, 11.5],
        [20, 15],
        [20, 18.5],
        [4.5, 18.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    rect(3, 18.5, 18.5, 2.5, R(0.5, p, 1.25)),
    path('M9 6.5L14 6.5'),
    path('M9 10.5L14 10.5'),
    path('M13 15.5L15.45 13.01'),
  ],
  'ski-helmet': () => [
    path('M3.61 11.36C4 6.5 7.5 3 12 3S20 6.5 20.39 11.36'),
    path(
      'M2.5 13.5C2.5 12 3.5 11 5 11L19 11C20.5 11 21.5 12 21.5 13.5L21.5 15C21.5 16.5 20.5 17.5 19 17.5L16 17.5C14 17.5 14 15.5 12 15.5S10 17.5 8 17.5L5 17.5C3.5 17.5 2.5 16.5 2.5 15Z',
    ),
    path('M5.5 17.5C5.5 19.5 7 21 9.5 21'),
    path('M18.5 17.5C18.5 19.5 17 21 14.5 21'),
    path('M9.5 6.5L14.5 6.5'),
  ],
  'cross-country-ski': (p) => [
    round(14.5, 4.5, 2, p),
    pline(
      [
        [12.62, 8.58],
        [10, 13.5],
        [14, 16],
        [13, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [10.36, 13.41],
        [8, 17],
        [4, 21],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [12.67, 8.6],
        [17, 11.5],
        [19.5, 10],
      ],
      [0, 1, 0],
      p,
    ),
    path('M17.5 11.2L20 21'),
    path('M2.5 21L21.5 21'),
  ],
  'ski-jump': (p) => [
    path('M2.5 9C7 11 6.5 19.5 17 18'),
    path('M2.5 9L2.5 21.5'),
    path('M7.5 16.5L7.5 21.5'),
    round(19.5, 4.5, 2, p),
    path('M18.5 8L14.67 11.41'),
    path('M9 13L21.5 9.5'),
  ],
  'snowboard-boot': (p) => [
    path('M5 4C7 2.5 11 2.5 13 4L13 11C16 12.5 20.5 13 20.5 17L20.5 19.5L5 19.5Z'),
    rect(3.5, 19.5, 17, 2, R(1, p, 1)),
    path('M8 8L13 8'),
    path('M8 11L13 11'),
    path('M5 16L9 15'),
  ],
  'snowboard-binding': (p) => [
    path('M4 3.5C6.5 3 8 3.5 8.5 5L9 17.5L5.5 17.5C3.5 13 3 7.5 4 3.5Z'),
    rect(4.5, 17.5, 16.5, 3.5, R(1, p, 1.75)),
    path('M9 17.5C9 10.5 15 10.5 15 17.5'),
    path('M15 17.5C15 12.5 20 12.5 20 17.5'),
  ],
  crampon: (p) => [
    poly(
      [
        [5.5, 3],
        [12.5, 3],
        [12.5, 8.5],
        [19, 11],
        [19, 14],
        [5.5, 14],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [3.5, 14],
        [19, 14],
        [21, 17],
        [17.5, 17],
        [16, 21],
        [13.5, 17],
        [11, 21],
        [8.5, 17],
        [6, 21],
        [3.5, 17],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
    path('M5.5 8.5L12.76 8.5'),
  ],
  'ice-axe': (p) => [
    path('M2.5 10C6 5 11 3 17 3L20.5 3L21.5 8L17.5 6.5L15 6.5C10.5 6.5 6 8 2.5 10Z'),
    rect(13.5, 6.5, 3, 12, R(0.5, p, 1.5)),
    path('M15 18.5L15 21.5'),
  ],
  bobsled: () => [
    path('M2.5 14.5C2.5 11 5.5 9 9.5 9L19.5 9C20.5 9 21.5 10 21.5 11L21.5 15L4 15C3 15 2.5 14.8 2.5 14.5Z'),
    path('M5 18L19 18'),
    path('M7 15L7 18'),
    path('M17 15L17 18'),
    path('M9 9C9 4.5 14 4.5 14 9'),
    path('M14 9C14 4.5 19 4.5 19 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ski-boot': P(5, ['press'], press(ALL, [12.25, 21], 0.8)),
  'ski-helmet': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'cross-country-ski': P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'ski-jump': P(6, ['lift'], lift([3, 4, 5], [15.25, 7.75], 1.2)),
  'snowboard-boot': P(5, ['press'], press(ALL, [12, 21.5], 0.8)),
  'snowboard-binding': P(4, ['press'], press(ALL, [12.25, 21], 0.8)),
  crampon: P(3, ['press'], press(ALL, [12.12, 20.72], 0.8)),
  'ice-axe': P(3, ['swing'], swing(ALL, [12, 21.5], 8)),
  bobsled: P(6, ['rattle'], rattle(ALL, [12, 18], 0.8)),
}
