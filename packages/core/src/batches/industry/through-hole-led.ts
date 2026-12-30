// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'through-hole-led': 'industry',
  'tile-saw': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'through-hole-led': (p) => [
    path('M7.5 12.5V8a4.5 4.5 0 0 1 9 0v4.5'),
    rect(6, 12.5, 12, 2.5, R(1, p, 1.25)),
    path('M10 15L10 21.5'),
    path('M14 15L14 19'),
  ],
  'tile-saw': (p) => [
    path('M5 13.5A6 6 0 0 1 17 13.5'),
    round(11, 12, 1.5, p),
    path('M2.5 13.5L21.5 13.5'),
    rect(4, 13.5, 16, 5, R(1.5, p, 2.5)),
    path('M6.5 18.5L6.5 21'),
    path('M17.5 18.5L17.5 21'),
    path('M19.5 3.5C20.5 5 21.2 6 21.2 7A1.7 1.7 0 0 1 17.8 7C17.8 6 18.5 5 19.5 3.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'through-hole-led': P(4, ['pop'], pop(ALL, [12, 12.5], 0.1)),
  'tile-saw': P(7, ['rattle'], rattle([0, 1], [11, 10.5], 0.8)),
}
