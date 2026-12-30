// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  stockpot: 'tools',
  'saute-pan': 'tools',
  'grill-pan': 'tools',
  'cast-iron-skillet': 'tools',
  'roasting-pan': 'tools',
  'casserole-dish': 'tools',
}

export const recipes: Record<string, Recipe> = {
  stockpot: () => [
    path('M5 8L19 8L19 19C19 20 18.2 21 17 21L7 21C5.8 21 5 20 5 19Z'),
    path('M5 8L19 8'),
    path('M5 11L2.5 11L2.5 13.5L5 13.5M19 11L21.5 11L21.5 13.5L19 13.5'),
    path('M7 8c0-4 10-4 10 0'),
    path('M12 5L12 3.5'),
  ],
  'saute-pan': () => [
    path('M2.5 10.5L15.5 10.5L15.5 15.5C15.5 17 14.5 18 13 18L5 18C3.5 18 2.5 17 2.5 15.5Z'),
    path('M15.5 12L21.5 9'),
    path('M4.5 10.5C4.5 7 13.5 7 13.5 10.5'),
    path('M9 7.8L9 6.5'),
  ],
  'grill-pan': (p) => [
    rect(3, 6, 12, 12, R(2.5, p, 6)),
    rect(15, 10.5, 6.5, 3, R(1.5, p, 1.5)),
    path('M6 11L8.5 8.5'),
    path('M6.5 15.5L12 10'),
    path('M10 16L12 14'),
  ],
  'cast-iron-skillet': (p) => [
    round(10.5, 13.5, 7.5, p),
    round(10.5, 13.5, 5, p),
    path('M15 7.5L19 3C20.5 1.5 22.5 3.5 21 5L16.5 9'),
  ],
  'roasting-pan': () => [
    path('M4 10L20 10L18.5 18C18.3 18.6 17.9 19 17.3 19L6.7 19C6.1 19 5.7 18.6 5.5 18Z'),
    path('M4 10L2.5 10M20 10L21.5 10'),
    path('M6.5 15.5L17.5 15.5'),
    path('M7 10c0-6 10-6 10 0'),
  ],
  'casserole-dish': (p) => [
    path('M5 12L19 12L19 17C19 19 17.5 20.5 15.5 20.5L8.5 20.5C6.5 20.5 5 19 5 17Z'),
    path('M5 12L2.5 12L2.5 14L5 14M19 12L21.5 12L21.5 14L19 14'),
    path('M4.5 12C4.5 6 19.5 6 19.5 12Z'),
    round(12, 5.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  stockpot: P(5, ['boil'], rattle([3, 4], [12, 5.75], 1)),
  'saute-pan': P(4, ['toss'], swing(ALL, [21.5, 12.25], 6)),
  'grill-pan': P(5, ['sizzle'], rattle(ALL, [12.25, 12], 0.8)),
  'cast-iron-skillet': P(3, ['flip'], swing(ALL, [21.53, 2.47], 6)),
  'roasting-pan': P(4, ['roast'], rattle(3, [12, 7.75], 1)),
  'casserole-dish': P(4, ['lid'], lift([2, 3], [12, 12], 1.2)),
}
