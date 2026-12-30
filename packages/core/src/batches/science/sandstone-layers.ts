// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, stagger } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sandstone-layers': 'science',
  'limestone-cave': 'science',
  'garnet-crystal': 'science',
  'calcite-rhomb': 'science',
}

export const recipes: Record<string, Recipe> = {
  'sandstone-layers': () => [
    path('M2.5 20.5L2.5 9C4.5 6.5 5.5 4.5 8.5 4.5L15.5 4.5C18.5 4.5 19.5 6.5 21.5 9L21.5 20.5Z'),
    path('M2.5 10.5C5.5 9 7.5 12 12 10.5S18.5 12 21.5 10.5'),
    path('M2.5 15.5C5.5 14 7.5 17 12 15.5S18.5 17 21.5 15.5'),
    dot(8.5, 18),
    dot(15.5, 8),
  ],
  'limestone-cave': () => [
    path('M2.5 20.5C2.5 10 5 3.5 12 3.5S21.5 10.5 21.5 20.5Z'),
    path('M5.98 6.04L8.5 12L9.89 3.72'),
    path('M14.11 3.74L15.5 11L17.5 5.5'),
    path('M9 20.5L12 13.5L15 20.5'),
    dot(17.5, 16),
  ],
  'garnet-crystal': (p) => [
    poly(
      [
        [12, 2.5],
        [20, 7],
        [20, 17],
        [12, 21.5],
        [4, 17],
        [4, 7],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [12, 7],
        [16, 12],
        [12, 17],
        [8, 12],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 2.65L12 7.3'),
    path('M12 16.7L12 21.35'),
    path('M4.14 7.08L8 12L4.14 16.92'),
    path('M19.86 7.08L16 12L19.86 16.92'),
  ],
  'calcite-rhomb': (p) => [
    poly(
      [
        [7, 3],
        [18.5, 4.5],
        [21.5, 16],
        [17, 21],
        [5.5, 19.5],
        [2.5, 8],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [2.63, 8.03],
        [14, 9.5],
        [18.36, 4.65],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M14 9.5L16.95 20.88'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sandstone-layers': P(5, ['lift'], ...stagger([1, 2], { x: 0, y: 0.8 })),
  'limestone-cave': P(5, ['lift'], lift(4, [17.5, 16], 1.2)),
  'garnet-crystal': P(6, ['pop'], pop(ALL, [12, 12], 0.08)),
  'calcite-rhomb': P(3, ['rattle'], rattle(ALL, [12, 20.94], 0.8)),
}
