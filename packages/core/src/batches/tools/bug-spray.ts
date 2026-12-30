// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bug-spray': 'tools',
  'bear-canister': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'bug-spray': (p) => [
    rect(3.5, 9.5, 8, 12, R(2, p, 4)),
    rect(5.5, 6.5, 4, 3, R(0.5, p, 1.5)),
    path('M6.5 6.5L6.5 4L10.5 4'),
    dot(14, 4),
    dot(17, 3),
    dot(16.5, 6),
    round(17, 15.5, 2.5, p),
    path(
      'M15.1 13.88L13.5 12.5M19 13.8L20.5 12.5M14.5 15.7L12.8 15.7M19.5 15.7L21.2 15.7M15 17.5L13.5 19M19 17.5L20.5 19',
    ),
  ],
  'bear-canister': (p) => [
    rect(5, 3, 14, 4, R(1.5, p, 2)),
    path('M5.5 6.75L5.5 19A2.5 2.5 0 0 0 8 21.5L16 21.5A2.5 2.5 0 0 0 18.5 19L18.5 6.75'),
    path('M9.5 17C9.5 15.5 10.8 14 12 14S14.5 15.5 14.5 17S13 17.5 12 17.5S9.5 18.5 9.5 17Z'),
    dot(9, 12.5),
    dot(12, 11),
    dot(15, 12.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bug-spray': P(8, ['spray'], pop([3, 4, 5], [13.5, 4.5], 0.2), press(2, [8.5, 5.25], 1)),
  'bear-canister': P(6, ['bob'], lift(ALL, [12, 21.5], 1)),
}
