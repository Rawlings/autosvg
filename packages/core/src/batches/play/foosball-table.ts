// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'foosball-table': 'play',
  'air-hockey-table': 'play',
  'pool-table': 'play',
  'gumball-machine': 'play',
}

export const recipes: Record<string, Recipe> = {
  'foosball-table': (p) => [
    rect(5, 3, 14, 18, R(2, p, 7)),
    path('M2.5 7.5L19 7.5'),
    path('M5 12L21.5 12'),
    path('M2.5 16.5L19 16.5'),
    path('M9.5 6L9.5 9M14.5 6L14.5 9M12 10.5L12 13.5M9.5 15L9.5 18M14.5 15L14.5 18'),
  ],
  'air-hockey-table': (p) => [
    rect(2.5, 5, 19, 14, R(3, p, 7)),
    path('M12 5L12 19'),
    round(7, 12, 2.5, p),
    dot(7, 12),
    round(17, 9.5, 1.5, p),
    path('M2.5 9.5C5.5 9.5 5.5 14.5 2.5 14.5'),
  ],
  'pool-table': (p) => [
    rect(2.5, 12, 19, 3.5, R(1, p, 1.75)),
    path('M5 15.5L4 21'),
    path('M19 15.5L20 21'),
    round(6.5, 10, 2, p),
    round(11.5, 10, 2, p),
    path('M14.5 9.5L21.5 3.5'),
  ],
  'gumball-machine': (p) => [
    round(12, 8.5, 6, p),
    path('M8.56 13.42L6.5 21L17.5 21L15.44 13.42'),
    round(9.5, 9.5, 1, p),
    round(12.5, 6, 1, p),
    round(14, 10, 1, p),
    round(12, 17.5, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'foosball-table': P(5, ['rattle'], rattle([1, 2, 3, 4], [12, 12], 1)),
  'air-hockey-table': P(6, ['rattle'], rattle(4, [17, 9.5], 1.5)),
  'pool-table': P(6, ['rattle'], rattle(5, [18, 6.5], 1.5)),
  'gumball-machine': P(6, ['rattle'], rattle(ALL, [12, 21], 0.8)),
}
