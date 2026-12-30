// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, press, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'food-jar': 'tools',
  'bread-box': 'tools',
  'spice-rack': 'tools',
  'utensil-crock': 'tools',
  'dish-rack': 'tools',
  'dish-brush': 'tools',
  sponge: 'tools',
  'paper-towel-roll': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'food-jar': (p) => [
    path('M6 9h12v9a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z'),
    rect(5, 4, 14, 5, R(2, p, 2.5)),
    path('M10 13L14 13'),
  ],
  'bread-box': () => [path('M3 20V12c0-5 4-8 9-8s9 3 9 8v8z'), path('M3 15L21 15'), path('M10 11L14 11')],
  'spice-rack': () => [
    path('M4.5 11V7l.75-1V3h4v3l.75 1v4z'),
    path('M14 11V7l.75-1V3h4v3l.75 1v4z'),
    path('M4.5 21v-4l.75-1v-3h4v3l.75 1v4z'),
    path('M14 21v-4l.75-1v-3h4v3l.75 1v4z'),
    path('M2.5 11L21.5 11'),
    path('M2.5 21L21.5 21'),
  ],
  'utensil-crock': (p) => [
    poly(
      [
        [7, 12],
        [19, 12],
        [18, 21],
        [8, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M10 12L8.43 7.32'),
    round(7.5, 5, 2.5, p),
    path('M13.5 12L13.5 7'),
    rect(12, 2.5, 3, 4.5, R(1, p, 1.5)),
    path('M16.5 12L19 3.5'),
  ],
  'dish-rack': (p) => [
    path('M3.5 14.5C3.5 8 5.5 3.5 8 3.5s4.5 4.5 4.5 11'),
    poly(
      [
        [15.5, 8],
        [20, 8],
        [20.5, 14.5],
        [15, 14.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M3.5 14.5L21.5 14.5'),
    pline(
      [
        [4, 14.5],
        [5, 20.5],
        [19, 20.5],
        [20, 14.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M12.5 14.5L12.5 20.5'),
  ],
  'dish-brush': (p) => [
    poly(
      [
        [2.77, 12.79],
        [10.13, 8.54],
        [12.13, 12],
        [4.77, 16.25],
      ],
      [2, 2, 2, 2],
      p,
    ),
    poly(
      [
        [10.38, 8.97],
        [19.48, 3.72],
        [20.98, 6.32],
        [11.88, 11.57],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6.07 15.5L8.57 19.83'),
    path('M8.45 14.13L10.95 18.46'),
    path('M10.83 12.75L13.33 17.08'),
  ],
  sponge: (p) => [
    rect(3, 10, 18, 10, R(3, p, 5)),
    path('M3 14L21 14'),
    dot(8, 17),
    dot(12, 18),
    dot(16, 17),
    round(8, 5, 2, p),
    round(14, 6, 1, p),
  ],
  'paper-towel-roll': (p) => [
    path('M3 6v12c0 3 12 3 12 0V6'),
    path('M3 6c0-3 12-3 12 0s-12 3-12 0z'),
    pline(
      [
        [15, 7],
        [21, 7],
        [21, 19],
        [19.5, 18],
        [18, 19],
        [16.5, 18],
        [14.71, 18.76],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    round(9, 6, 0.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'food-jar': withStates(P(3, ['lift', 'open'], lift(1, [12, 6.5], 1.5), on(1, ramp(2, { x: 0, y: -1.5 }))), ['open']),
  'bread-box': withStates(P(3, ['press', 'open'], press(ALL, [12, 20], 1), on(2, ramp(2, { x: 0, y: -2 }))), ['open']),
  'spice-rack': P(6, ['rattle'], rattle(ALL, [12, 12], 1)),
  'utensil-crock': P(6, ['rattle'], swing([1, 2], [10, 12], -6), swing(5, [16.5, 12], 6)),
  'dish-rack': P(5, ['rattle'], rattle(ALL, [12.5, 20.5], 1)),
  'dish-brush': P(5, ['rattle'], rattle(ALL, [11.97, 12.05], 1)),
  sponge: P(7, ['rattle'], rattle(ALL, [12, 11.5], 1)),
  'paper-towel-roll': P(4, ['swing'], swing(2, [15, 7], 6)),
}
