// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, pulse, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bark-pile': 'industry',
  'socket-rail': 'industry',
  'quarry-bench': 'industry',
  'tailings-pond': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'bark-pile': () => [
    path('M2.5 18.5C7 18.5 7.5 5.5 12 5.5S17 18.5 21.5 18.5Z'),
    path('M9.5 13L12.5 10.5'),
    path('M11.5 16L15 14.5'),
    path('M7.5 16.5L9.5 16'),
  ],
  'socket-rail': (p) => [
    rect(2.5, 14, 19, 4, R(1, p, 2)),
    rect(3.5, 6, 3.5, 8, R(0.5, p, 1.75)),
    rect(9, 6, 4.5, 8, R(0.5, p, 2.25)),
    rect(15.5, 6, 5.5, 8, R(0.5, p, 2.75)),
    path('M3.5 10L7 10M9 10L13.5 10M15.5 10L21 10'),
  ],
  'quarry-bench': (p) => [
    pline(
      [
        [2.5, 4.5],
        [8, 4.5],
        [8, 9.5],
        [14.5, 9.5],
        [14.5, 14.5],
        [21.5, 14.5],
        [21.5, 20],
        [2.5, 20],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    rect(17, 10.5, 3.5, 4, R(0.5, p, 1.75)),
    rect(10.5, 5.5, 3, 4, R(0.5, p, 1.5)),
  ],
  'tailings-pond': (p) => [
    poly(
      [
        [12.5, 18.5],
        [15.5, 5.5],
        [18, 5.5],
        [21.5, 18.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M2.5 9.5C4.2 8 5.8 8 7.5 9.5S10.8 11 12.5 9.5'),
    path('M2.5 14C4.2 12.5 5.8 12.5 7.5 14S10 15.2 11 14.8'),
    path('M2.5 18.5L14 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bark-pile': P(
    4,
    ['settle'],
    on(ALL, [12, 18.5], pulse(1, { t: 0, w: 0.6, h: -0.08, s: 0.04 })),
    on([1, 2, 3], [11.25, 16.5], pulse(1, { t: 0.3, w: 0.6, y: -0.8 })),
  ),
  'socket-rail': P(5, ['lift'], lift([1, 2, 3, 4], [12.25, 14], 1.2)),
  'quarry-bench': P(3, ['haul'], press(1, [18.75, 14.5], 1.2)),
  'tailings-pond': P(4, ['ripple'], rattle([1, 2], [7.5, 11.75], 1.2)),
}
