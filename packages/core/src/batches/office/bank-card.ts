// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, rattle } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bank-card': 'office',
  'debit-terminal': 'office',
  'payment-ring': 'office',
  'cash-stack': 'office',
  'coin-pouch': 'office',
}

export const recipes: Record<string, Recipe> = {
  'bank-card': (p) => [
    rect(2.5, 5, 19, 14, R(2.5, p, 7)),
    path('M2.5 9.5L21.5 9.5'),
    path('M6 15L10 15'),
    round(17, 15, 1.5, p),
  ],
  'debit-terminal': (p) => [
    rect(5.5, 7.5, 13, 14, R(2.5, p, 6.5)),
    rect(8.5, 10.5, 7, 3.5, R(0.5, p, 1.75)),
    path('M8.5 7.5V2.5h7v5'),
    dot(9, 17),
    dot(12, 17),
    dot(15, 17),
    path('M10.5 19L13.5 19'),
  ],
  'payment-ring': (p) => [
    round(12, 15, 6.5, p),
    round(12, 15, 4, p),
    path('M9 5.5C11 4 13 4 15 5.5'),
    path('M7 3.5C10 2 14 2 17 3.5'),
  ],
  'cash-stack': (p) => [
    rect(2.5, 4, 16, 10, R(1.5, p, 5)),
    round(10.5, 9, 2.5, p),
    path('M5.5 17.5h14a2 2 0 0 0 2-2V8'),
    path('M8 20.5h11.5'),
  ],
  'coin-pouch': (p) => [
    path('M9.5 8C5 10.5 3.5 13 3.5 16C3.5 19.5 6.5 21 12 21S20.5 19.5 20.5 16C20.5 13 19 10.5 14.5 8'),
    path('M9.5 8L7.5 3.5C10 5 10.5 3 12 3S14 5 16.5 3.5L14.5 8'),
    path('M9.5 8L14.5 8'),
    round(12, 14.5, 2.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bank-card': P(4, ['press'], press(ALL, [12, 12], 0.8), on(2, [6, 15], pulse(1, { t: 0.4, w: 0.5, x: 1 }))),
  'debit-terminal': P(7, ['press'], press(ALL, [12, 21.5], 0.8), on(2, [12, 7.5], pulse(1, { t: 0.3, w: 0.6, y: -1 }))),
  'payment-ring': P(4, ['pop'], pop([2, 3], [12, 5.5], 0.15)),
  'cash-stack': P(4, ['lift'], lift([0, 1], [10.5, 9], 1.2)),
  'coin-pouch': P(4, ['rattle'], rattle(ALL, [12, 21], 0.9), on(3, [12, 14.5], pulse(1, { t: 0.3, w: 0.5, y: -1 }))),
}
