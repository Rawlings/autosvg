// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  flail: 'tools',
  'hand-seeder': 'tools',
  'broadcast-spreader': 'tools',
  'hay-fork': 'tools',
  'grain-scoop': 'tools',
}

export const recipes: Record<string, Recipe> = {
  flail: (p) => [
    path('M3 20L10.67 6.75'),
    round(11.5, 5.5, 1.5, p),
    path('M12.75 6.33L14.7 8.4'),
    poly(
      [
        [13.5, 9],
        [16.5, 7.5],
        [21, 16],
        [18, 17.5],
      ],
      [1.2, 1.2, 1.2, 1.2],
      p,
    ),
  ],
  'hand-seeder': (p) => [
    round(7, 17, 3.5, p),
    poly(
      [
        [9, 6],
        [18, 6],
        [16, 12],
        [11, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M7 17L11.13 11.81'),
    path('M16.9 9.3L21.5 4'),
    path('M14 15L14.01 15ZM16.5 17.5L16.51 17.5ZM13.5 19.5L13.51 19.5Z'),
  ],
  'broadcast-spreader': (p) => [
    poly(
      [
        [7, 6],
        [17, 6],
        [14, 12],
        [10, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 12L12 16'),
    path('M8 16L16 16'),
    round(8, 18.5, 2.5, p),
    round(16, 18.5, 2.5, p),
    path(
      'M16.24 6.47L21 2.5M4.5 10L4.51 10ZM2.5 13.5L2.51 13.5ZM4.5 17L4.51 17ZM19.5 10L19.51 10ZM21.5 13.5L21.51 13.5ZM19.5 17L19.51 17Z',
    ),
  ],
  'hay-fork': (p) => [
    path('M7 3L7 8C7 10.5 9 12 12 12S17 10.5 17 8L17 3'),
    path('M12 3L12 17.5'),
    round(12, 19.5, 2, p),
  ],
  'grain-scoop': (p) => [
    path('M2.5 13C6.5 13 10.5 11.5 13 9L14 18.5C14 19.5 13 20.5 12 20.5L7 20.5C4.5 20.5 2.5 17 2.5 13Z'),
    path('M13.5 13L17.5 8.5'),
    poly(
      [
        [16, 7],
        [19, 3.5],
        [21.5, 6],
        [19, 10],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  flail: P(4, ['swing'], swing([2, 3], [11.5, 5.5], 12)),
  'hand-seeder': P(5, ['stagger'], ...stagger([4], { x: 0, y: 1.5 }), rattle([0, 1, 2, 3], [12.5, 20.5], 0.8)),
  'broadcast-spreader': P(6, ['rattle'], rattle(ALL, [12.01, 21], 0.8)),
  'hay-fork': P(3, ['swing'], swing(ALL, [12, 21], 6)),
  'grain-scoop': P(3, ['swing'], swing(ALL, [18, 7], 8)),
}
