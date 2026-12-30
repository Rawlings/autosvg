// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lint-roller': 'tools',
  'fabric-shaver': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'lint-roller': (p) => [
    rect(6.5, 2.5, 11, 12.5, R(2.5, p, 5.5)),
    path('M6.5 6.5L17.5 8'),
    path('M6.5 11L17.5 12.5'),
    path('M12 15L12 17'),
    rect(10.5, 17, 3, 4.5, R(1.5, p, 1.5)),
  ],
  'fabric-shaver': (p) => [
    round(12, 8.5, 6, p),
    round(12, 8.5, 3, p),
    path('M8.5 13.4C9 16 9 18 9.5 19.5C10 21 10.5 21.5 12 21.5C13.5 21.5 14 21 14.5 19.5C15 18 15 16 15.5 13.4'),
    path('M12 16.5L12 18.5'),
    dot(12, 8.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lint-roller': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'fabric-shaver': P(5, ['rattle'], rattle(ALL, [12, 12], 0.8)),
}
