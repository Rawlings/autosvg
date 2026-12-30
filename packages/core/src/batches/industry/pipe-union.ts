// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pipe-union': 'industry',
  'pipe-cap': 'industry',
  'pipe-nipple': 'industry',
  'compression-fitting': 'industry',
  'p-trap': 'industry',
  's-trap': 'industry',
  'bottle-trap': 'industry',
  'ball-valve': 'industry',
  'gate-valve': 'industry',
  'butterfly-valve': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'pipe-union': (p) => [
    rect(8, 5.5, 8, 13, R(1.5, p, 4)),
    path('M8 10L16 10'),
    path('M8 14L16 14'),
    path('M8 9L2.5 9L2.5 15L8 15'),
    path('M16 9L21.5 9L21.5 15L16 15'),
  ],
  'pipe-cap': () => [
    path('M5.5 4.5C5.5 3.4 8.4 2.5 12 2.5S18.5 3.4 18.5 4.5S15.6 6.5 12 6.5S5.5 5.6 5.5 4.5Z'),
    path('M5.5 4.5L5.5 8C5.5 9.1 8.4 10 12 10S18.5 9.1 18.5 8L18.5 4.5'),
    path('M7 14C7 13 9.2 12.2 12 12.2S17 13 17 14S14.8 15.8 12 15.8S7 15 7 14Z'),
    path('M7 14L7 20C7 21 9.2 21.5 12 21.5S17 21 17 20L17 14'),
    path('M7 18.5C7 19.3 9.2 19.5 12 19S17 18 17 17.5'),
  ],
  'pipe-nipple': (p) => [
    rect(8.5, 6.5, 7, 11, R(1, p, 3.5)),
    pline(
      [
        [8.5, 8],
        [2.5, 8],
        [2.5, 16],
        [8.5, 16],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [15.5, 8],
        [21.5, 8],
        [21.5, 16],
        [15.5, 16],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M4 8L5 16M6.5 8L7.5 16'),
    path('M16.5 8L17.5 16M19 8L20 16'),
  ],
  'compression-fitting': (p) => [
    rect(8.5, 6, 7, 12, R(1, p, 3.5)),
    rect(3, 8, 3.5, 8, R(1, p, 1.75)),
    rect(17.5, 8, 3.5, 8, R(1, p, 1.75)),
    path('M6.5 10L8.5 10'),
    path('M6.5 14L8.5 14'),
    path('M15.5 10L17.5 10'),
    path('M15.5 14L17.5 14'),
    path('M12 6L12 18'),
  ],
  'p-trap': () => [
    path('M3 3.5L3 14.5C3 17.8 5.7 20.5 9 20.5S15 17.8 15 14.5L15 13C15 12.2 15.7 11.5 16.5 11.5L21.5 11.5'),
    path('M8 3.5L8 14.5C8 15.1 8.4 15.5 9 15.5S10 15.1 10 14.5L10 13C10 9.5 13 6.5 16.5 6.5L21.5 6.5'),
  ],
  's-trap': () => [
    path('M3 2.5L3 13.5C3 16.5 5.5 19 8.5 19S14 16.5 14 13.5L14 11C14 10.4 14.4 10 15 10S16 10.4 16 11L16 21.5'),
    path(
      'M7.5 2.5L7.5 13.5C7.5 14.1 7.9 14.5 8.5 14.5S9.5 14.1 9.5 13.5L9.5 11C9.5 8 12 5.5 15 5.5S20.5 8 20.5 11L20.5 21.5',
    ),
  ],
  'bottle-trap': (p) => [
    rect(7.5, 2.5, 5, 5, R(0.5, p, 2.5)),
    rect(5, 7.5, 10, 14, R(2, p, 5)),
    path('M15 10L19.5 10L19.5 14L15 14'),
    path('M5 16.5L15 16.5'),
  ],
  'ball-valve': (p) => [
    round(12, 14.5, 5, p),
    rect(3, 11.5, 4, 6, R(1, p, 2)),
    rect(17, 11.5, 4, 6, R(1, p, 2)),
    path('M12 9.5L12 5'),
    path('M12 5L20 5'),
  ],
  'gate-valve': () => [
    path('M6 11L18 19L18 11L6 19Z'),
    path('M6 11L6 19'),
    path('M12 15L12 6'),
    path('M7.5 6L16.5 6'),
    path('M2.5 15L6 15'),
    path('M18 15L21.5 15'),
  ],
  'butterfly-valve': (p) => [
    round(12, 14, 7, p),
    rect(2.5, 11.5, 2.5, 5, R(1, p, 1.25)),
    rect(19, 11.5, 2.5, 5, R(1, p, 1.25)),
    path('M14.5 9.7A5 2 -60 1 1 9.5 18.3A5 2 -60 1 1 14.5 9.7Z'),
    path('M12 11.19L12 3.5'),
    path('M10.5 3.5L20.5 3.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pipe-union': P(5, ['swing'], swing([1, 2], [12, 12], 6)),
  'pipe-cap': P(5, ['lift'], lift([0, 1], [12, 6.25], 1.2)),
  'pipe-nipple': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'compression-fitting': P(8, ['press'], lift(1, [4.75, 12], 1)),
  'p-trap': P(2, ['rattle'], rattle(ALL, [12.25, 12], 0.8)),
  's-trap': P(2, ['rattle'], rattle(ALL, [11.75, 12], 0.8)),
  'bottle-trap': P(4, ['rattle'], rattle(ALL, [12.25, 12], 0.8)),
  'ball-valve': P(5, ['swing'], swing([3, 4], [12, 9.5], 16)),
  'gate-valve': P(6, ['swing'], swing([2, 3], [12, 6], 8)),
  'butterfly-valve': P(6, ['swing'], swing([4, 5], [12, 11.8], 16)),
}
