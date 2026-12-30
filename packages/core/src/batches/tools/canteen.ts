// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  canteen: 'tools',
  'hydration-pack': 'tools',
  'mess-kit': 'tools',
  spork: 'tools',
  thermos: 'tools',
  'cooler-box': 'tools',
  'camping-chair': 'tools',
  'camping-cot': 'tools',
  'sleeping-pad': 'tools',
  'camp-pillow': 'tools',
}

export const recipes: Record<string, Recipe> = {
  canteen: (p) => [
    round(12, 13.5, 7.5, p),
    rect(10, 2.5, 4, 3.5, R(1, p, 1.75)),
    round(12, 13.5, 3.5, p),
    path('M6.47 8.43C4 6 4.5 4 7 4L10 4'),
  ],
  'hydration-pack': (p) => [
    rect(5, 6, 11, 15.5, R(4, p, 5.5)),
    path('M8 11h5'),
    path('M10.5 6C10.5 3 14 2.5 16.5 3.5C19.5 5 19.5 8 19.5 12C19.5 14 18.5 15 18.5 17'),
    path('M10.5 15.5C10.5 15.5 9 17.5 9 18.3A1.5 1.5 0 0 0 12 18.3C12 17.5 10.5 15.5 10.5 15.5Z'),
  ],
  'mess-kit': () => [
    path('M3 12L16 12L16 16C16 18.5 14 20.5 11.5 20.5L7.5 20.5C5 20.5 3 18.5 3 16Z'),
    path('M16 13.5L21.5 12'),
    path('M3.5 9C4 5.5 15 5.5 15.5 9Z'),
    path('M9.5 6.4L9.5 4'),
  ],
  spork: () => [
    path('M7.5 3.5L9.7 5.5L12 3.5L14.3 5.5L16.5 3.5L16.5 8.5C16.5 11.5 14.5 13.5 12 13.5C9.5 13.5 7.5 11.5 7.5 8.5Z'),
    path('M11 13.4L11 20C11 21.8 13 21.8 13 20L13 13.4'),
  ],
  thermos: (p) => [
    rect(5.5, 7.5, 10, 14, R(2.5, p, 5)),
    path('M7 7.68L7 4A1.5 1.5 0 0 1 8.5 2.5L12.5 2.5A1.5 1.5 0 0 1 14 4L14 7.68'),
    path('M5.5 11.5L15.5 11.5'),
    path('M15.5 11.5L17 11.5C18.5 11.5 19.5 12.5 19.5 14L19.5 15.5C19.5 17 18.5 18 17 18L15.5 18'),
  ],
  'cooler-box': (p) => [
    rect(3, 10.5, 18, 10.5, R(2, p, 5.25)),
    rect(2.5, 7, 19, 3.5, R(1, p, 1.75)),
    path('M8 7L8 5.5A1.5 1.5 0 0 1 9.5 4L14.5 4A1.5 1.5 0 0 1 16 5.5L16 7'),
    path('M10 15L14 15'),
  ],
  'camping-chair': () => [
    path('M5 3L8 14'),
    path('M8 14L18 14'),
    path('M8 14L17 21'),
    path('M18 14L7 21'),
    path('M6.59 9L13 9'),
  ],
  'camping-cot': (p) => [
    rect(2.5, 9.5, 19, 3, R(1.5, p, 1.5)),
    path('M5 12.5L9 19'),
    path('M9 12.5L5 19'),
    path('M15 12.5L19 19'),
    path('M19 12.5L15 19'),
    rect(3.5, 5.5, 6, 4, R(1.5, p, 2)),
  ],
  'sleeping-pad': (p) => [
    round(7.5, 12, 4.5, p),
    round(7.5, 12, 1.5, p),
    path('M7.5 7.5L20 7.5C21 7.5 21.5 8 21.5 9L21.5 16.5L7.5 16.5'),
    path('M15 7.5L15 16.5'),
  ],
  'camp-pillow': (p) => [
    path(
      'M3 7.5C3 5.5 4.5 6 6 6.5C9.5 7.5 14.5 7.5 18 6.5C19.5 6 21 5.5 21 7.5C20 10.5 20 13.5 21 16.5C21 18.5 19.5 18 18 17.5C14.5 16.5 9.5 16.5 6 17.5C4.5 18 3 18.5 3 16.5C4 13.5 4 10.5 3 7.5Z',
    ),
    round(16.5, 13.5, 1, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  canteen: P(4, ['slosh'], swing(ALL, [12, 2.5], 6)),
  'hydration-pack': P(4, ['bob'], lift(ALL, [12.25, 21.5], 1)),
  'mess-kit': withStates(P(4, ['clink', 'open'], lift([2, 3], [9.5, 6.5], 1), on([2, 3], ramp(2, { x: 0, y: -1.5 }))), [
    'open',
  ]),
  spork: P(2, ['scoop'], swing(ALL, [12, 21.35], 8)),
  thermos: withStates(P(4, ['pop', 'open'], lift(1, [10.5, 5.09], 1.2), on(1, ramp(2, { x: 6, y: 0 }))), ['open']),
  'cooler-box': withStates(
    P(4, ['hinge', 'open'], swing([1, 2], [2.5, 10.5], -4), on([1, 2], [2.5, 10.5], ramp(2, { r: -14 }))),
    ['open'],
  ),
  'camping-chair': P(5, ['creak'], rattle(ALL, [11.5, 21], 0.8)),
  'camping-cot': P(6, ['creak'], press([0, 5], [12, 9], 1)),
  'sleeping-pad': P(4, ['roll'], swing([0, 1], [7.5, 12], 30)),
  'camp-pillow': P(2, ['puff'], pop(ALL, [12, 12], 0.08)),
}
