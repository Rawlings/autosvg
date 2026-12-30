// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, stagger } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'org-chart': 'charts',
}

export const recipes: Record<string, Recipe> = {
  'org-chart': (p) => [
    rect(9, 3, 6, 5.5, R(1.5, p, 2.75)),
    rect(2.5, 15.5, 5, 5, R(1, p, 2.5)),
    rect(9.5, 15.5, 5, 5, R(1, p, 2.5)),
    rect(16.5, 15.5, 5, 5, R(1, p, 2.5)),
    path('M5 15.5V12h14v3.5M12 8.5v7'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'org-chart': P(5, ['stagger'], ...stagger([1, 2, 3], { x: 0, y: 1 })),
}
