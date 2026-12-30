// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, stagger } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'soxhlet-extractor': 'science',
  'beehive-shelf': 'science',
  'dean-stark-trap': 'science',
}

export const recipes: Record<string, Recipe> = {
  'soxhlet-extractor': (p) => [
    rect(10, 2.5, 4, 4.5, R(1, p, 2)),
    rect(9, 7, 6, 8.5, R(1.5, p, 3)),
    round(12, 18.5, 3, p),
    path('M15 9.5L19.5 9.5L19.5 16L15 18.5'),
    pline(
      [
        [9, 13],
        [5, 13],
        [5, 8],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'beehive-shelf': (p) => [
    path('M3.5 21C3.5 13 7 8 9 8L15 8C17 8 20.5 13 20.5 21Z'),
    path('M9 21L9 18C9 14 15 14 15 18L15 21'),
    round(12, 4.5, 1, p),
    round(16, 5, 1, p),
  ],
  'dean-stark-trap': (p) => [
    round(8, 17, 4.5, p),
    path('M8 12.5L8 9L16 9'),
    rect(16, 2.5, 5, 6.5, 0),
    path('M16 9L16 18C16 22 21 22 21 18L21 9'),
    path('M16 14L18.5 14'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'soxhlet-extractor': P(5, ['rattle'], rattle(ALL, [12.25, 21.5], 0.8)),
  'beehive-shelf': P(4, ['stagger'], ...stagger([2, 3], { x: 0, y: -1 })),
  'dean-stark-trap': P(5, ['rattle'], rattle(0, [8, 21.5], 1)),
}
