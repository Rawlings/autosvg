// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'race-car': 'transport',
  'roof-rack': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'race-car': (p) => [
    path('M6.5 3L17.5 3'),
    path('M11 3L13 3L15 12.5L15 21L9 21L9 12.5ZM6 8.5L9.8 8.5M14.2 8.5L18 8.5M6 17.5L9 17.5M15 17.5L18 17.5'),
    rect(3, 6, 3, 5, R(1, p, 1.5)),
    rect(18, 6, 3, 5, R(1, p, 1.5)),
    rect(3, 15, 3, 5, R(1, p, 1.5)),
    rect(18, 15, 3, 5, R(1, p, 1.5)),
  ],
  'roof-rack': (p) => [
    rect(6, 5, 12, 5, R(1.5, p, 2.5)),
    path('M9.5 5L9.5 2.75L14.5 2.75L14.5 5'),
    path('M4 10L20 10M7.5 10L7.5 12.5M16.5 10L16.5 12.5'),
    path('M5 19.5L3 19.5L3 15L6 12.5L18 12.5L21 15L21 19.5L19 19.5M9 19.5L15 19.5'),
    round(7, 19.5, 2, p),
    round(17, 19.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'race-car': P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'roof-rack': P(6, ['rattle'], rattle([0, 1], [12, 10], 0.8)),
}
