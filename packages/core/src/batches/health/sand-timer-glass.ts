// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, press, pulse, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sand-timer-glass': 'health',
  'noise-canceling-earmuffs': 'health',
}

export const recipes: Record<string, Recipe> = {
  'sand-timer-glass': (p) => [
    rect(4.5, 2.5, 15, 3, R(1, p, 1.5)),
    rect(4.5, 18.5, 15, 3, R(1, p, 1.5)),
    path('M8 5.5C8 8.5 10.8 10 10.8 12S8 15.5 8 18.5M16 5.5C16 8.5 13.2 10 13.2 12S16 15.5 16 18.5'),
    path('M5.5 5.5L5.5 18.5'),
    path('M18.5 5.5L18.5 18.5'),
  ],
  'noise-canceling-earmuffs': (p) => [
    path('M5.5 11.5L5.5 10A6.5 6.5 0 0 1 18.5 10L18.5 11.5'),
    rect(2.5, 11.5, 6, 9.5, R(3, p, 3)),
    rect(15.5, 11.5, 6, 9.5, R(3, p, 3)),
    path('M10.8 15L13.2 17.4M13.2 15L10.8 17.4'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sand-timer-glass': P(5, ['flip'], swing(ALL, [12, 12], 12)),
  'noise-canceling-earmuffs': P(
    4,
    ['seal'],
    press(0, [12, 11.5], 0.8),
    on(1, [5.5, 16.25], pulse(1, { x: 0.6 })),
    on(2, [18.5, 16.25], pulse(1, { x: -0.6 })),
  ),
}
