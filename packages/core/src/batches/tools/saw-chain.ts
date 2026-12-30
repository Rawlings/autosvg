// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'saw-chain': 'tools',
  'chainsaw-helmet': 'tools',
  'sapling-guard': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'saw-chain': (p) => [
    rect(2, 14, 6.5, 5, R(2.5, p, 2.5)),
    path('M8.5 19.5L8.5 7C8.5 6 9.3 5.5 10.5 5.5C14.5 5.5 17.5 7 18.5 10.5L15.5 10.5L15.5 19.5Z'),
    rect(15.5, 14, 6.5, 5, R(2.5, p, 2.5)),
    dot(5, 16.5),
    dot(12, 16),
    dot(19, 16.5),
  ],
  'chainsaw-helmet': (p) => [
    path('M3 10C3 5.5 6.5 2.5 11 2.5S19 5.5 19 10'),
    path('M3 10L21.5 10'),
    round(8, 16, 3.5, p),
    path('M8 10L8 12.5'),
    path('M14.5 10C14.5 15 15 18 16 20.5C19.5 19.5 21.5 16 21.5 10'),
    path('M18 10L18 19.5M14.7 15L20.92 15'),
  ],
  'sapling-guard': (p) => [
    rect(6.5, 9.5, 7.5, 12, R(1, p, 3.75)),
    path('M10 9.5L10 6C9.5 3.5 7.5 2.5 5.5 3C5.5 5 7 6.5 10 6C10.5 3.5 12.5 2.5 14.5 3C14.5 5 13 6.5 10 6'),
    path('M18.5 7L18.5 21.5'),
    path('M14 13.5L18.5 13.5'),
    path('M3 21.5L21 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'saw-chain': P(6, ['rattle'], rattle(ALL, [12, 12.5], 0.8)),
  'chainsaw-helmet': P(6, ['bob'], lift(ALL, [12.25, 11.5], 1)),
  'sapling-guard': P(5, ['swing'], swing(1, [10, 9.5], 6)),
}
