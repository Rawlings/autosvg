// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'hard-hat-light': 'tools',
  'safety-vest': 'tools',
  'work-glove': 'tools',
  'safety-goggles': 'tools',
  'brick-trowel': 'tools',
  chisel: 'tools',
  mallet: 'tools',
  sledgehammer: 'tools',
  pickaxe: 'tools',
}

export const recipes: Record<string, Recipe> = {
  'hard-hat-light': (p) => [
    path('M4 16.5C4 11 7 7.5 10.5 7.5C12.8 7.5 14.6 8.7 15.7 10.5M16.2 15.5V16.5'),
    path('M7.8 8.32L7.8 5.5L12.8 5.5L12.8 7.99'),
    rect(3, 16.5, 16, 3, R(1.25, p, 1.5)),
    rect(13.5, 10.5, 4, 5, R(1, p, 2)),
    path('M19.5 10.5L21.25 9.25M19.75 13H21.5M19.5 15.5L21.25 16.75'),
  ],
  'safety-vest': () => [
    path('M8 3.5L5 5v4.5c0 .8-.4 1.5-1 2V20.5h16V11.5c-.6-.5-1-1.2-1-2V5l-3-1.5L12 11z'),
    path('M12 11L12 20.5'),
    path('M4 15.5L12 15.5'),
    path('M12 15.5L20 15.5'),
  ],
  'work-glove': (p) => [
    path(
      'M8 17.11L8 12.5C7 11 5 10 5.5 8.5S8 7.5 9 9.5L9 5.5A1.5 1.5 0 0 1 12 5.5L12 4.5A1.5 1.5 0 0 1 15 4.5L15 5.5A1.5 1.5 0 0 1 18 5.5L18 17.11',
    ),
    rect(7.5, 17, 11, 4, R(1, p, 2)),
  ],
  'safety-goggles': (p) => [
    path(
      'M8 7L16 7C18 7 19.5 8.5 19.5 10.5L19.5 13.5C19.5 15.5 18 17 16 17L15 17C13.5 17 13.5 14.5 12 14.5S10.5 17 9 17L8 17C6 17 4.5 15.5 4.5 13.5L4.5 10.5C4.5 8.5 6 7 8 7Z',
    ),
    round(9, 11.5, 2, p),
    round(15.5, 11.5, 2, p),
    path('M4.5 12L2.5 12'),
    path('M19.5 12L21.5 12'),
  ],
  'brick-trowel': (p) => [
    path('M3 21l3-11 8 8z'),
    pline(
      [
        [10, 14],
        [10, 11],
        [13, 8],
      ],
      [0, 1, 0],
      p,
    ),
    poly(
      [
        [12.08, 8.69],
        [18.44, 2.33],
        [20.92, 4.81],
        [14.56, 11.17],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
  ],
  chisel: (p) => [rect(9, 3, 6, 7, R(2, p, 3)), path('M8 10L16 10'), path('M10 10L14 10L14 21L10 18Z')],
  mallet: (p) => [rect(4, 4, 16, 8, R(2.5, p, 4)), rect(10.5, 12, 3, 9, R(1, p, 1.5))],
  sledgehammer: (p) => [
    poly(
      [
        [3.49, 11.27],
        [11.27, 3.49],
        [15.51, 7.73],
        [7.73, 15.51],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M11.62 11.62L20 20'),
  ],
  pickaxe: (p) => [
    path('M7.5 4C12 2.5 15.5 3.5 18 6S21.5 12 20 16.5C19 13.5 17.5 10.5 15.5 8.5S10.5 5 7.5 4Z'),
    path('M8.79 15.25L15.5 8.5'),
    poly(
      [
        [2.54, 19.59],
        [7.84, 14.29],
        [9.96, 16.41],
        [4.66, 21.71],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'hard-hat-light': P(5, ['flicker'], flicker(4, [19.5, 13])),
  'safety-vest': P(4, ['swing'], swing(ALL, [12, 3.5], 4)),
  'work-glove': P(2, ['swing'], swing(ALL, [11.96, 21], 8)),
  'safety-goggles': P(5, ['lift'], lift(ALL, [12, 12], 1.2)),
  'brick-trowel': P(3, ['swing'], swing(ALL, [11.6, 12.03], 6)),
  chisel: P(3, ['press'], press(ALL, [12, 3], 1.2)),
  mallet: P(2, ['swing'], swing(ALL, [12, 21], 10)),
  sledgehammer: P(2, ['swing'], swing(ALL, [20, 20], 10)),
  pickaxe: P(3, ['swing'], swing(ALL, [3.16, 21.09], 10)),
}
