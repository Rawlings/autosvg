// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'refuge-chamber': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'refuge-chamber': (p) => [
    rect(3, 4, 18, 14, R(3, p, 7)),
    rect(6, 6.5, 7, 11.5, R(2, p, 3.5)),
    round(9.5, 11, 1.5, p),
    path('M17 8.5L17 13.5'),
    path('M14.5 11L19.5 11'),
    path('M6 18L6 21'),
    path('M18 18L18 21'),
    path('M3 21L21 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'refuge-chamber': P(8, ['rattle'], rattle(ALL, [12, 21], 0.8)),
}
