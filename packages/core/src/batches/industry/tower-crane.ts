// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tower-crane': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'tower-crane': () => [
    path('M6 21L6 3'),
    path('M10 21.5L10 7'),
    path('M2.5 7L21.5 7'),
    path('M2.5 7L6 3L19 7'),
    path('M6 21L10 16.5L6 12L10 7.5'),
    path('M17.5 7L17.5 13C17.5 14 19.5 14 19.5 15.2A1.5 1.5 0 0 1 16.5 15.2'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tower-crane': P(6, ['hoist'], lift(5, [18, 11.85], -1.2), swing(5, [17.5, 7], 5)),
}
