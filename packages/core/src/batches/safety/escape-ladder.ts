// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'escape-ladder': 'safety',
  'smoke-hood': 'safety',
  'breathing-apparatus': 'safety',
  'rescue-stretcher-basket': 'safety',
  'jaws-of-life': 'safety',
  'reflective-triangle': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'escape-ladder': () => [
    path('M7 6L7 21.5'),
    path('M17 6L17 21.5'),
    path('M7 6L7 5C7 1.7 3 1.7 3 5L3 8M17 6L17 5C17 1.7 21 1.7 21 5L21 8'),
    path('M7 9L17 9'),
    path('M7 13.5L17 13.5'),
    path('M7 18L17 18'),
  ],
  'smoke-hood': (p) => [
    path('M4 21.5C4 19.5 6 18.5 6 16.5L6 10C6 5.5 8.5 2.5 12 2.5S18 5.5 18 10L18 16.5C18 18.5 20 19.5 20 21.5Z'),
    rect(8.5, 7.5, 7, 5, R(2, p, 2.5)),
    round(12, 16.5, 2, p),
  ],
  'breathing-apparatus': (p) => [
    rect(3.5, 7.5, 7, 14, R(3.5, p, 3.5)),
    rect(5.5, 4, 3, 3.5, R(0.5, p, 1.5)),
    path('M3.5 12.5L10.5 12.5'),
    path('M7 4C7 1.5 17 2 17 8.5'),
    round(16, 13.5, 5, p),
    round(16, 14.5, 1.5, p),
  ],
  'rescue-stretcher-basket': () => [
    path('M2.5 14L21.5 14C21 18 19 20.5 16 20.5L8 20.5C5 20.5 3 18 2.5 14Z'),
    path('M8 14L8 20.5'),
    path('M16 14L16 20.5'),
    path('M3.5 14L12 5.5L20.5 14'),
    path('M12 3.5L12 5.5'),
  ],
  'jaws-of-life': (p) => [
    rect(2.5, 9, 10, 7, R(2, p, 3.5)),
    path('M5 9L5 7C5 5 10.5 5 10.5 7L10.5 9'),
    path('M12.5 10.5L16 6L21.5 3.5L17.5 9.5L12.5 12'),
    path('M12.5 14.5L16 19L21.5 20.5L17.5 15L12.5 12.5'),
  ],
  'reflective-triangle': (p) => [
    poly(
      [
        [12, 1.5],
        [21.5, 18],
        [2.5, 18],
      ],
      [2, 2, 2],
      p,
    ),
    poly(
      [
        [12, 7],
        [16.5, 14.5],
        [7.5, 14.5],
      ],
      [1, 1, 1],
      p,
    ),
    path('M6 18L6 20.5'),
    path('M18 18L18 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'escape-ladder': P(6, ['swing'], swing(ALL, [12, 2.53], 5)),
  'smoke-hood': P(3, ['pulse'], pop(2, [12, 16.5], 0.15)),
  'breathing-apparatus': P(6, ['pulse'], pop([4, 5], [16, 13.5], 0.08)),
  'rescue-stretcher-basket': P(5, ['swing'], swing(ALL, [12, 3.5], 8)),
  'jaws-of-life': P(4, ['press'], swing(2, [12.5, 11.5], 8), swing(3, [12.5, 13.5], -8)),
  'reflective-triangle': P(4, ['flicker'], flicker(1, [12, 11.22])),
}
