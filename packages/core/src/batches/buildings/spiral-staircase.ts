// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, stagger } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'spiral-staircase': 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'spiral-staircase': () => [
    path('M12 2.5L12 21.5'),
    path('M19.5 20.5C19.5 15.5 4.5 16.5 4.5 12S19.5 8.5 19.5 3.5'),
    path('M12 18L17.92 18'),
    path('M12 14L6 14'),
    path('M12 10L6 10'),
    path('M12 6L17.92 6'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'spiral-staircase': P(6, ['stagger'], ...stagger([2, 3, 4], { x: 0, y: -1 })),
}
