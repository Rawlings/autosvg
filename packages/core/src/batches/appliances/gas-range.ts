// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, on, P, type PoseSpec, press, ramp, rattle, withStates } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'gas-range': 'appliances',
  'wall-oven': 'appliances',
  'hand-mixer': 'appliances',
  'immersion-blender': 'appliances',
  'panini-press': 'appliances',
  'electric-skillet': 'appliances',
  'sous-vide-stick': 'appliances',
  dehydrator: 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'gas-range': (p) => [
    rect(3.5, 11.5, 17, 10, R(2, p, 5)),
    rect(7.5, 16, 9, 2.5, R(1, p, 1.25)),
    path('M7 14L17 14'),
    path(
      'M8.5 2.5C8.5 4 10.3 4.8 10.3 6.5A2.3 2.3 0 0 1 5.7 6.5C5.7 5.6 6.1 4.9 6.7 4.4C6.9 5 7.3 5.3 7.7 5.3C7.5 4.5 7.5 3.5 8.5 2.5Z',
    ),
    path(
      'M16.5 2.5C16.5 4 18.3 4.8 18.3 6.5A2.3 2.3 0 0 1 13.7 6.5C13.7 5.6 14.1 4.9 14.7 4.4C14.9 5 15.3 5.3 15.7 5.3C15.5 4.5 15.5 3.5 16.5 2.5Z',
    ),
  ],
  'wall-oven': (p) => [
    rect(3, 2.5, 18, 19, R(2, p, 9)),
    rect(6, 7, 12, 10, R(2, p, 5)),
    path('M9 10L15 10'),
    path('M10 4.75L14 4.75'),
    path('M10 19.25L14 19.25'),
  ],
  'hand-mixer': () => [
    path('M3.5 13v-1c0-2.5 2-4 4.5-4h9c2.5 0 3.5 2 3.5 5z'),
    path('M8.5 8V6c0-1.5 1-2.5 2.5-2.5h3c1.5 0 2.5 1 2.5 2.5v2'),
    path('M7.5 13L7.5 15.5'),
    path('M13.5 13L13.5 15.5'),
    path('M7.5 15.5c-3 1-2.5 6 0 6s3-5 0-6z'),
    path('M13.5 15.5c-3 1-2.5 6 0 6s3-5 0-6z'),
  ],
  'immersion-blender': (p) => [
    pline(
      [
        [4, 10.5],
        [5.5, 21],
        [18.5, 21],
        [20, 10.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    rect(9.5, 2.5, 5, 8, R(2.5, p, 2.5)),
    path('M12 10.5L12 14.5'),
    path('M8.5 18c0-2.3 1.5-3.5 3.5-3.5s3.5 1.2 3.5 3.5z'),
  ],
  'panini-press': (p) => [
    rect(3, 16, 17, 4.5, R(1.5, p, 2.25)),
    path('M5.5 16v-1c0-1.5 1-2 2.5-2h7c1.5 0 2.5.5 2.5 2v1'),
    poly(
      [
        [4, 3.5],
        [19, 7],
        [18, 11],
        [3, 7.5],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M3.5 5.5L2.5 5'),
    pline(
      [
        [18.53, 8.88],
        [20.5, 9.5],
        [20.5, 18],
        [20, 18.25],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'electric-skillet': (p) => [
    path('M4.54 11.1C4.5 8 8 6.5 12 6.5S19.5 8 19.46 11.1'),
    rect(10.5, 3.5, 3, 3, R(1, p, 1.5)),
    poly(
      [
        [3, 11],
        [21, 11],
        [19, 17],
        [5, 17],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M7 17L7 20'),
    path('M17 17L17 20'),
    dot(12, 14),
  ],
  'sous-vide-stick': (p) => [
    path('M3 10v8c0 2 1 3 3 3h12c2 0 3-1 3-3v-8'),
    rect(9, 2.5, 6, 15.5, R(3, p, 3)),
    path('M12 6L12 8'),
    path('M3 13c1.5-1 3 1 6 0'),
    path('M15 13c3 1 4.5-1 6 0'),
  ],
  dehydrator: (p) => [
    path('M5 8c0-3 3-5 7-5s7 2 7 5z'),
    rect(4, 8, 16, 4.5, R(1.5, p, 2.25)),
    rect(4, 12.5, 16, 4.5, R(1.5, p, 2.25)),
    rect(4, 17, 16, 4.5, R(1.5, p, 2.25)),
    dot(12, 10.5),
    dot(12, 15),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'gas-range': withStates(P(5, ['flicker', 'off'], flicker([3, 4], [12, 8.8]), on([3, 4], ramp(2, { a: -1 }))), [
    'off',
  ]),
  'wall-oven': P(5, ['press'], press([1, 2], [12, 12], 1)),
  'hand-mixer': P(6, ['rattle'], rattle(ALL, [12, 12.5], 1)),
  'immersion-blender': P(4, ['press'], press([1, 2, 3], [12, 18], 1.5)),
  'panini-press': P(5, ['press'], press([2, 3, 4], [11.5, 18.25], 1.5)),
  'electric-skillet': P(6, ['boil'], rattle([0, 1], [12, 7.3], 1)),
  'sous-vide-stick': P(5, ['boil'], rattle([3, 4], [12, 13], 1)),
  dehydrator: P(6, ['rattle'], rattle(0, [12, 8], 1.2)),
}
