// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, press, pulse } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'back-protector': 'fashion',
  'chalk-bag': 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'back-protector': () => [
    path('M8 3C9 5.5 15 5.5 16 3L19.5 5C19.5 12 17.5 17.5 15 21L9 21C6.5 17.5 4.5 12 4.5 5Z'),
    path('M8 9.5L16 9.5'),
    path('M8 13L16 13'),
    path('M9 16.5L15 16.5'),
    path('M12 6L12 18.5'),
  ],
  'chalk-bag': (p) => [
    path('M6 10L18 10C18.5 17 17 21 12 21S5.5 17 6 10Z'),
    rect(5, 6, 14, 4, R(2, p, 2)),
    path('M2.5 14.5L6.01 14.5'),
    path('M17.99 14.5L21.5 14.5'),
    path('M9 3.5C9 2 11 2 12 3.5S15 5 15 3.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'back-protector': P(5, ['brace'], press(ALL, [12, 21], 0.8)),
  'chalk-bag': P(
    5,
    ['puff'],
    on(4, [12, 3.5], pulse(1, { t: 0.2, w: 0.6, y: -0.6, s: 0.15 })),
    press([0, 1, 2, 3], [12, 21], 0.8),
  ),
}
