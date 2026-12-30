// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'welding-gauntlet': 'safety',
  'leather-gaiter': 'safety',
  'chainsaw-chaps': 'safety',
  'arc-flash-hood': 'safety',
  'insulating-glove': 'safety',
  'cut-resistant-sleeve': 'safety',
  'disposable-coverall': 'safety',
  'bump-cap': 'safety',
  hairnet: 'safety',
  'beard-net': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'welding-gauntlet': (p) => [
    path(
      'M6 13.5L6 5.5A1.5 1.5 0 0 1 9 5.5L9 4.5A1.5 1.5 0 0 1 12 4.5L12 5.5A1.5 1.5 0 0 1 15 5.5L15 11.5L17 9.5C18.5 8.5 20 10 19 11.5L16 16.5L6 16.5Z',
    ),
    poly(
      [
        [6, 14.5],
        [14, 14.5],
        [16, 21],
        [4, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'leather-gaiter': (p) => [
    path('M7 3L16 3L15 16L19 20.5L5 20.5L8 16Z'),
    rect(13.5, 6, 5.5, 3, R(1, p, 1.5)),
    rect(13, 12, 5.5, 3, R(1, p, 1.5)),
    path('M7.4 7.5L13.5 7.5'),
    path('M7.8 13.5L13 13.5'),
  ],
  'chainsaw-chaps': (p) => [
    rect(4, 3, 16, 3.5, R(1, p, 1.75)),
    poly(
      [
        [5, 6.5],
        [11, 6.5],
        [9.5, 21],
        [3.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [13, 6.5],
        [19, 6.5],
        [20.5, 21],
        [14.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M4.4 13L10.3 13'),
    path('M13.7 13L19.7 13'),
  ],
  'arc-flash-hood': (p) => [
    path('M5 17.5L5 9.5C5 5.5 8 2.5 12 2.5S19 5.5 19 9.5L19 17.5L21.5 21.5L2.5 21.5Z'),
    rect(8, 8, 8, 5.5, R(2, p, 2.75)),
    path('M12.8 15.5L10.8 18L13.3 18L11.3 21.5'),
  ],
  'insulating-glove': () => [
    path(
      'M5 16.5L5 6.5C5 4.5 8 4.5 8 6.5L8 4.5C8 2.5 11 2.5 11 4.5L11 5.5C11 3.5 14 3.5 14 5.5L14 12.5L16 10C17.5 8 20 10 18.5 12L15 16.5L15 21L5 21Z',
    ),
    path('M10.5 9.5L8 13.5L12 13.5L9.5 18.5'),
    path('M5 18.5L15 18.5'),
  ],
  'cut-resistant-sleeve': (p) => [
    poly(
      [
        [3, 3],
        [12, 3],
        [10.5, 21],
        [5.5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M3.48 6.5L11.7 6.5'),
    path('M5.02 17.5L10.8 17.5'),
    path('M16 3C19.5 5 21 9 20.5 14L16 14Z'),
    path('M18 14L18 21'),
  ],
  'disposable-coverall': () => [
    path(
      'M9 7.5L9 6C9 2 15 2 15 6L15 7.5L19.5 9.5L21.5 18L18.5 18.8L16.5 13.8L16.5 21.5L13 21.5L13 16L11 16L11 21.5L7.5 21.5L7.5 12.3L5.5 17.3L2.5 16.5L4.5 9.5Z',
    ),
    path('M12 8L12 13.5'),
  ],
  'bump-cap': () => [
    path('M3 17L3 15C3 10 6.5 7 11 7S19 10 19 15L19 17.38'),
    path('M3 17L16 17C19 17 21 18 21.5 19.5L3 19.5Z'),
    path('M11 5L11 7'),
    path('M7 14L9 12'),
    path('M11 14L13 12'),
  ],
  hairnet: () => [
    path('M4 17C1 9 6 5 12 5S23 9 20 17'),
    path('M4 17C6 20 8 15.5 9.3 18S12.8 17 14.7 18S18 20 20 17'),
    path('M5 9.5L14.31 17.85'),
    path('M19 9.5L8.97 17.52'),
    path('M9.94 5.16L19.7 13'),
    path('M14.06 5.16L4.3 13'),
  ],
  'beard-net': () => [
    path('M4 7C5 16 8 21 12 21S19 16 20 7C17 10 15 10.5 12 10.5S7 10 4 7Z'),
    path('M4 7L4 3'),
    path('M20 7L20 3'),
    path('M9.5 6.5L14.5 6.5'),
    path('M6.5 11L15.21 19.75'),
    path('M17.5 11L8.79 19.75'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'welding-gauntlet': P(2, ['wave'], swing(ALL, [11.84, 21], 10)),
  'leather-gaiter': P(5, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
  'chainsaw-chaps': P(5, ['swing'], swing(ALL, [12, 3], 6)),
  'arc-flash-hood': P(3, ['shake'], swing(ALL, [12, 21.5], 4)),
  'insulating-glove': P(3, ['wave'], swing(ALL, [11.98, 21], 10)),
  'cut-resistant-sleeve': P(5, ['press'], press([3, 4], [18.3, 12], -1.5)),
  'disposable-coverall': P(2, ['float'], lift(ALL, [12, 12.25], 1)),
  'bump-cap': P(5, ['bump'], press(ALL, [12.25, 19.5], 1)),
  hairnet: P(6, ['pop'], pop(ALL, [12, 12], 0.1)),
  'beard-net': P(6, ['sway'], swing(ALL, [12, 3], 6)),
}
