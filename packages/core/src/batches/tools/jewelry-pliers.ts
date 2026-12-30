// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, on, P, type PoseSpec, pulse, wave } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'jewelry-pliers': 'tools',
  'jewelers-torch': 'tools',
  'carat-scale': 'tools',
  'rolling-mill': 'tools',
  'jewelers-saw': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'jewelry-pliers': (p) => [
    poly(
      [
        [7, 11],
        [9.8, 2.5],
        [10.8, 2.5],
        [10.8, 11],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [17, 11],
        [14.2, 2.5],
        [13.2, 2.5],
        [13.2, 11],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    round(12, 13, 2, p),
    path('M10.6 14.4C9 17 6 17.5 6.5 21.5'),
    path('M13.4 14.4C15 17 18 17.5 17.5 21.5'),
  ],
  'jewelers-torch': (p) => [
    rect(3, 4.5, 8.5, 6, R(2, p, 3)),
    rect(4, 10.5, 6.5, 9, R(2, p, 3.25)),
    rect(11.5, 6, 3.5, 3, R(0.5, p, 1.5)),
    path('M17 7.5C17.5 5 20 5.5 21.5 7.5C20 9.5 17.5 10 17 7.5Z'),
    path('M10.5 12.5C12.3 12.5 13 13.5 13 15.5'),
  ],
  'carat-scale': (p) => [
    rect(3, 13.5, 18, 6.5, R(2, p, 3.25)),
    path('M6 10.5L18 10.5'),
    path('M12 10.5L12 13.5'),
    poly(
      [
        [8.5, 7],
        [10.5, 4],
        [13.5, 4],
        [15.5, 7],
        [12, 10.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9 16.75L15 16.75'),
  ],
  'rolling-mill': (p) => [
    rect(3.5, 4, 3.5, 16, R(1, p, 1.75)),
    rect(14, 4, 3.5, 16, R(1, p, 1.75)),
    rect(7, 8, 7, 3.5, R(1, p, 1.75)),
    rect(7, 12.5, 7, 3.5, R(1, p, 1.75)),
    path('M7 5.5L14 5.5'),
    pline(
      [
        [17.5, 9.75],
        [21, 9.75],
        [21, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'jewelers-saw': (p) => [
    rect(2.5, 16.5, 7, 3.5, R(1.75, p, 1.75)),
    path('M9.5 18.25L11.25 20L13 18.25L14.75 20L16.5 18.25L18.25 20L20.5 18.25Z'),
    pline(
      [
        [10.5, 18.25],
        [10.5, 4],
        [20.5, 4],
        [20.5, 18.25],
      ],
      [0, 3, 3, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'jewelry-pliers': P(
    5,
    ['squeeze'],
    on([1, 3], [12, 13], pulse(1, { t: 0, w: 0.7, r: 5 })),
    on([0, 4], [12, 13], pulse(1, { t: 0, w: 0.7, r: -5 })),
    on(2, [12, 13], pulse(1, { t: 0.3, w: 0.7, s: 0.1 })),
  ),
  'jewelers-torch': P(5, ['flicker'], flicker(3, [17, 7.5])),
  'carat-scale': P(
    5,
    ['weigh'],
    on(3, [12, 7.15], pulse(1, { t: 0, w: 0.7, y: 0.8 })),
    on([1, 2], [12, 12], pulse(1, { t: 0.2, w: 0.8, y: 0.8 })),
  ),
  'rolling-mill': P(
    6,
    ['press'],
    on(2, [10.5, 9.75], pulse(1, { y: 0.8 })),
    on(3, [10.5, 14.25], pulse(1, { t: 0.2, w: 0.8, y: -0.8 })),
    on(5, [17.5, 9.75], wave(1, { n: 1, r: 8 })),
  ),
  'jewelers-saw': P(
    3,
    ['saw'],
    on([0, 1, 2], [11.5, 12], wave(1, { n: 2, x: 1 })),
    on(1, [15, 19.13], pulse(1, { t: 0.3, w: 0.7, y: 0.5 })),
  ),
}
