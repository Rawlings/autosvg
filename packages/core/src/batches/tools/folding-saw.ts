// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'folding-saw': 'tools',
  'multi-tool': 'tools',
  'pocket-knife': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'folding-saw': (p) => [
    rect(2.5, 15.5, 12.5, 5.5, R(2.75, p, 2.75)),
    dot(12, 18.5),
    path('M11 15.5L18.5 4L21.5 6L14.38 16.51'),
    path('M11 15.5L13 15L12.8 12.8L14.8 12.3L14.6 10.1L16.6 9.5L16.4 7.5L18.4 7L18.5 4'),
  ],
  'multi-tool': (p) => [
    rect(4, 15, 16, 6, R(3, p, 3)),
    path('M6.5 15L3.8 6.9C3.1 4.8 4 3 5.5 3C8 6 9 10 9.5 15'),
    path('M13 15L13 5.5'),
    path('M11.5 3L14.5 3'),
    path('M17 15L17 12.5C20 12 20 10.5 17.5 9.5C15.5 8.5 16 6.5 18.5 6C20.5 5.5 20.5 4 19 3'),
  ],
  'pocket-knife': (p) => [
    rect(2.5, 15, 19, 6, R(3, p, 3)),
    path('M6 15L16.5 4.5C18 3 19.5 3 20.5 3.5C20.5 8.5 16.5 13.5 10.5 15'),
    dot(6.5, 18),
    path('M11 18L17 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'folding-saw': P(4, ['saw'], rattle(ALL, [12, 12.5], 1)),
  'multi-tool': P(5, ['fan'], swing(1, [8, 15], -10)),
  'pocket-knife': P(4, ['flick'], swing(1, [6.5, 17], -10)),
}
