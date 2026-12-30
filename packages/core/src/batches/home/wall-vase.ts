// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'wall-vase': 'home',
  'table-runner': 'home',
}

export const recipes: Record<string, Recipe> = {
  'wall-vase': (p) => [
    path('M9 11L15 11L15 18C15 22.5 9 22.5 9 18Z'),
    path('M9 13.5L5.5 13.5L5.5 16.5L9 16.5M15 13.5L18.5 13.5L18.5 16.5L15 16.5'),
    path('M12 11L12 7.5'),
    round(12, 5, 2.5, p),
    path('M12 11C12 8.5 10 7 7 7C7 9.5 9 11 12 11Z'),
  ],
  'table-runner': () => [
    path('M2.5 5.5L21.5 5.5'),
    path('M4.5 5.5L4.5 16.5'),
    path('M19.5 5.5L19.5 16.5'),
    path('M8 5.5L8 15.5L12 18.5L16 15.5L16 5.5'),
    path('M8 12L16 12'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'wall-vase': P(5, ['sway'], swing([2, 3, 4], [12, 11], 6)),
  'table-runner': P(5, ['sway'], swing([3, 4], [12, 5.5], 4)),
}
