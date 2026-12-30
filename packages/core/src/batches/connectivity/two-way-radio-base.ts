// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'two-way-radio-base': 'connectivity',
  'headend-rack': 'connectivity',
  'cable-box': 'connectivity',
  'set-top-antenna': 'connectivity',
  'phone-jack': 'connectivity',
  'headphone-splitter': 'connectivity',
}

export const recipes: Record<string, Recipe> = {
  'two-way-radio-base': (p) => [
    rect(2.5, 11, 14, 9, R(2, p, 4.5)),
    path('M5.5 11L5.5 3.5'),
    round(7.5, 15.5, 2, p),
    path('M11.5 14L13.5 14'),
    rect(18, 5.5, 3.5, 7, R(1.5, p, 1.75)),
    path('M19.75 12.5v2c0 2-1.25 3-3.25 3'),
  ],
  'headend-rack': (p) => [
    rect(5, 9, 14, 12.5, R(2, p, 6.25)),
    path('M5 15.25L19 15.25'),
    path('M8 12h4M8 18.5h4'),
    path('M8.5 2.5c0 4 7 4 7 0z'),
    path('M12 5.5L12 9'),
  ],
  'cable-box': (p) => [
    rect(2.5, 11, 19, 8, R(2.5, p, 4)),
    path('M6 15L10 15'),
    dot(14.5, 15),
    dot(17.5, 15),
    path('M12 11V9c0-3 3-4 8-4.5'),
  ],
  'set-top-antenna': () => [
    path('M5.5 21c0-7.5 13-7.5 13 0z'),
    path('M9.57 15.74L4 3'),
    path('M14.43 15.74L20 3'),
    dot(12, 18),
  ],
  'phone-jack': (p) => [
    rect(4, 2.5, 16, 19, R(3, p, 8)),
    path('M8 8.5h8v6h-2v2.5h-4v-2.5H8z'),
    dot(12, 5.5),
    dot(12, 19),
  ],
  'headphone-splitter': (p) => [
    rect(4, 2.5, 5, 5.5, R(1.5, p, 2.5)),
    rect(15, 2.5, 5, 5.5, R(1.5, p, 2.5)),
    path('M6.5 8c0 4 5.5 2.5 5.5 6c0-3.5 5.5-2 5.5-6'),
    rect(10, 14, 4, 5, R(1, p, 2)),
    path('M12 19L12 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'two-way-radio-base': P(6, ['rattle'], rattle(4, [19.75, 9], 1)),
  'headend-rack': P(5, ['pulse'], pop(3, [12, 5.5], 0.15)),
  'cable-box': P(5, ['press'], press(ALL, [12, 19], 0.8)),
  'set-top-antenna': P(4, ['wiggle'], swing(1, [9.5, 15.5], -5), swing(2, [14.5, 15.5], 5)),
  'phone-jack': P(4, ['press'], press(1, [12, 12.75], 0.8)),
  'headphone-splitter': P(5, ['lift'], lift([3, 4], [12, 14], -0.8)),
}
