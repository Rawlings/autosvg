// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'metal-chopsticks': 'tools',
  'onggi-pot': 'tools',
  'kitchen-scissors': 'tools',
  'brass-bowl': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'metal-chopsticks': (p) => [
    rect(4, 3, 2.5, 18, R(1, p, 1.25)),
    rect(9, 3, 2.5, 18, R(1, p, 1.25)),
    path('M17 14C19 14 20 15.5 20 17.5S19 21 17 21S14 19.5 14 17.5S15 14 17 14Z'),
    path('M17 3L17 14'),
  ],
  'onggi-pot': (p) => [
    path(
      'M8 6.5L16 6.5C18.5 8 20.5 11 20.5 14C20.5 17.5 19 20 17 21.5L7 21.5C5 20 3.5 17.5 3.5 14C3.5 11 5.5 8 8 6.5Z',
    ),
    rect(6, 3.5, 12, 3, R(1.5, p, 1.5)),
    path('M3.68 12.5C9 14.5 15 14.5 20.32 12.5'),
  ],
  'kitchen-scissors': (p) => [
    round(6.5, 17.5, 3, p),
    round(17.5, 17.5, 3, p),
    path('M8.5 15.3L18 3C19.5 6 18.5 9 12 13'),
    path('M15.5 15.3L6 3C4.5 6 5.5 9 12 13'),
    dot(12, 11),
  ],
  'brass-bowl': () => [
    path('M3 6L21 6C21 12 18 16.5 15 18L9 18C6 16.5 3 12 3 6Z'),
    path('M3 6L21 6'),
    path('M6 9.5C6.5 12 7.8 14 9.5 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'metal-chopsticks': P(4, ['rattle'], rattle([0, 1], [7.75, 12], 0.8)),
  'onggi-pot': withStates(P(3, ['lift', 'open'], lift(1, [12, 5], 0.9), on(1, [18, 6.5], ramp(2, { r: 14 }))), [
    'open',
  ]),
  'kitchen-scissors': P(5, ['snip'], swing([0, 2], [12, 11], 6), swing([1, 3], [12, 11], -6)),
  'brass-bowl': P(3, ['tip'], swing(ALL, [12, 18], 8)),
}
