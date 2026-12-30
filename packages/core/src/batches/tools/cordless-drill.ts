// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cordless-drill': 'tools',
  'planer-hand': 'tools',
  'chisel-set': 'tools',
  'tool-chest': 'tools',
  'utility-cart': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'cordless-drill': (p) => [
    poly(
      [
        [3, 3.5],
        [14, 3.5],
        [14, 11.5],
        [10.5, 11.5],
        [11.5, 16],
        [6, 16],
        [5, 11.5],
        [3, 11.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [14, 5],
        [17.5, 6],
        [17.5, 9],
        [14, 10],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M17.5 7.5L21.5 7.5'),
    rect(4.5, 16, 9, 4.5, R(1, p, 2.25)),
  ],
  'planer-hand': (p) => [
    rect(2.5, 16.5, 19, 3.5, R(1, p, 1.75)),
    path('M4 16.5L4 12A2 2 0 0 1 6 10L18 10L20.5 13L20.5 16.5'),
    path('M7 10L7 7.5A2 2 0 0 1 9 5.5L12.5 5.5A2 2 0 0 1 14.2 6.5L16.5 10'),
    rect(17.5, 4.5, 4, 3, R(1.5, p, 1.5)),
    path('M19.5 7.5L19.5 11.8'),
    round(15.5, 13.5, 1, p),
  ],
  'chisel-set': (p) => [
    rect(3, 3, 3.5, 7.5, R(1.5, p, 1.75)),
    path('M3.75 10.5L5.75 10.5L5.75 19L3.75 21Z'),
    rect(10, 3, 4.5, 7.5, R(1.5, p, 2.25)),
    path('M10.5 10.5L13.5 10.5L13.5 19L10.5 21Z'),
    rect(17, 3, 4.5, 7.5, R(1.5, p, 2.25)),
    path('M17.5 10.5L21 10.5L21 19L17.5 21Z'),
  ],
  'tool-chest': (p) => [
    rect(3, 7, 18, 14, R(2, p, 7)),
    pline(
      [
        [8, 7],
        [8, 3.5],
        [16, 3.5],
        [16, 7],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M3 11.5L21 11.5M3 16L21 16'),
    path('M10 9.25L14 9.25M10 13.75L14 13.75M10 18.5L14 18.5'),
  ],
  'utility-cart': (p) => [
    rect(6, 8, 15, 2.5, R(1, p, 1.25)),
    rect(6, 14.5, 15, 2.5, R(1, p, 1.25)),
    path('M7.5 10.5L7.5 14.5M19.5 10.5L19.5 14.5M7.5 17L7.5 18M19.5 17L19.5 18'),
    pline(
      [
        [2.5, 4],
        [6, 4],
        [7.5, 8],
      ],
      [0, 1, 0],
      p,
    ),
    round(7.5, 19.5, 1.5, p),
    round(19.5, 19.5, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cordless-drill': P(4, ['drill'], rattle(ALL, [12.25, 12], 0.8)),
  'planer-hand': P(6, ['shave'], lift(ALL, [12, 12.25], 1)),
  'chisel-set': P(6, ['tap'], lift([2, 3], [12.25, 12], 1.5), lift([4, 5], [19.25, 12], 1)),
  'tool-chest': P(4, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'utility-cart': P(6, ['roll'], rattle(ALL, [11.75, 21], 0.8)),
}
