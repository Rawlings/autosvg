// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rock-hammer': 'science',
  'mineral-crystal': 'science',
  'quartz-cluster': 'science',
  'amethyst-point': 'science',
  'pyrite-cube': 'science',
  'mica-sheet': 'science',
  'obsidian-shard': 'science',
  boulder: 'science',
}

export const recipes: Record<string, Recipe> = {
  'rock-hammer': () => [
    path('M4 4.5L13 4.5C16 4.5 18.5 5.5 20.5 8C18 7.2 16 7.2 14 7.5L4 7.5Z'),
    path('M7.5 7.5L7.5 19.5'),
    path('M10.5 7.5L10.5 19.5'),
    path('M7.5 19.5L10.5 19.5'),
  ],
  'mineral-crystal': (p) => [
    poly(
      [
        [12, 2.5],
        [16, 7],
        [16, 19],
        [8, 19],
        [8, 7],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 7L12 19'),
    path('M8 7l4 2 4-2'),
    poly(
      [
        [8, 11],
        [4, 14],
        [4, 19],
        [8, 19],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [16, 13],
        [20, 15.5],
        [20, 19],
        [16, 19],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M2.5 21.5L21.5 21.5'),
  ],
  'quartz-cluster': (p) => [
    poly(
      [
        [9, 20],
        [9, 6.5],
        [12, 3],
        [15, 6.5],
        [15, 20],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [9, 18],
        [3.5, 11.5],
        [4, 8.5],
        [7, 8.5],
        [9, 11],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [15, 20],
        [15, 13.5],
        [18.5, 10],
        [21, 11],
        [20.5, 14],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M3 20L21 20'),
  ],
  'amethyst-point': (p) => [
    poly(
      [
        [12, 2.5],
        [17, 8],
        [16, 18],
        [8, 18],
        [7, 8],
      ],
      [0.8, 0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M7 8l5 2 5-2'),
    path('M12 10L12 18'),
    path('M6 21.5C7 19 8 18 8 18L16 18S17 19 18 21.5Z'),
  ],
  'pyrite-cube': (p) => [
    poly(
      [
        [3.5, 9.5],
        [9, 6.5],
        [15, 8.5],
        [15, 17],
        [9.5, 21],
        [3.5, 17.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M3.5 9.5L9.5 12L14.9 8.57M9.5 12L9.5 21'),
    poly(
      [
        [15, 10],
        [20.5, 8],
        [20.5, 15],
        [15, 17],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9 6.5L9 4L15 2.5L20.5 5L20.5 8.3'),
  ],
  'mica-sheet': (p) => [
    poly(
      [
        [9, 4],
        [20, 6.5],
        [15, 11.5],
        [4, 9],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M4 9L4 12L15 14.5L20 9.5L20 6.5'),
    path('M4 14L4 17L15 19.5L20 14.5L20 13'),
  ],
  'obsidian-shard': (p) => [
    poly(
      [
        [14, 2.5],
        [18.5, 9],
        [17, 16],
        [9, 21.5],
        [5.5, 15],
        [8, 8],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M13.97 2.76L12 12L17 16M12 12L9.06 21.25M12 12L5.5 15'),
  ],
  boulder: () => [
    path(
      'M4 18C2.5 16.5 2.5 13 5 10.5L8 5.5C9 4 10.5 3.5 12 3.5L16 4.5C17.5 5 18.5 6.5 19 8L21 13C21.8 15.5 21 18 18.5 18.5C14.5 19.3 8.5 19.5 6 18Z',
    ),
    path('M8.5 10L11.5 11.5L12.5 14.5M15 7L14.5 9'),
    path('M2.5 21L21.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'rock-hammer': P(4, ['swing'], swing(ALL, [9, 19.5], -12)),
  'mineral-crystal': P(6, ['pop'], pop(ALL, [12, 21.5], 0.08)),
  'quartz-cluster': P(4, ['pop'], pop([1, 2], [12, 20], 0.1)),
  'amethyst-point': P(4, ['pop'], pop([0, 1, 2], [12, 18], 0.08)),
  'pyrite-cube': P(4, ['pop'], pop(ALL, [12, 11.75], 0.08)),
  'mica-sheet': P(3, ['lift'], lift(0, [12, 7.75], 1.5)),
  'obsidian-shard': P(2, ['rattle'], rattle(ALL, [11.98, 12.01], 0.8)),
  boulder: P(3, ['rattle'], rattle(ALL, [12, 21], 0.8)),
}
