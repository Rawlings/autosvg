// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'french-fries': 'food',
  'onion-rings': 'food',
  'corn-dog': 'food',
  'sloppy-joe': 'food',
}

export const recipes: Record<string, Recipe> = {
  'french-fries': (p) => [
    path('M5 10.5C7 13 17 13 19 10.5L17 20A1.5 1.5 0 0 1 15.5 21.5L8.5 21.5A1.5 1.5 0 0 1 7 20Z'),
    pline(
      [
        [6.94, 11.67],
        [6, 5],
        [8.5, 4.5],
        [9.47, 12.22],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [10.5, 12.32],
        [10.5, 2.5],
        [13.5, 2.5],
        [13.5, 12.32],
      ],
      [0, 1, 1, 0],
      p,
    ),
    pline(
      [
        [14.53, 12.22],
        [15.5, 4.5],
        [18, 5],
        [17.06, 11.67],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'onion-rings': (p) => [
    round(9.5, 9.5, 7, p),
    round(9.5, 9.5, 3.5, p),
    path('M16.3 8C19.3 8.8 21.5 11.5 21.5 14.5A7 7 0 0 1 8.14 16.37'),
    path('M15.86 12.43A3.5 3.5 0 1 1 11.85 16.09'),
  ],
  'corn-dog': (p) => [
    poly(
      [
        [15.62, 1.72],
        [21.28, 7.38],
        [11.38, 17.28],
        [5.72, 11.62],
      ],
      [4, 4, 4, 4],
      p,
    ),
    path('M4 21L9.47 15.14'),
    path('M10 13L11 10L14 11L15 8L18 9'),
  ],
  'sloppy-joe': () => [
    path('M3.5 10.5C3.5 2 20.5 2 20.5 10.5Z'),
    path(
      'M3.5 10.5C2 12 3 14 5 14C6 14 6.5 13.5 7.5 13.5L7.5 16A1.5 1.5 0 0 0 10.5 16L10.5 14C12.5 13 14.5 15 16.5 14.5S18.5 15 19.5 15C21.5 15 22 12.5 20.5 10.5',
    ),
    path('M4 17L4 17.5A2.5 2.5 0 0 0 6.5 20L17.5 20A2.5 2.5 0 0 0 20 17.5L20 17'),
    dot(10, 6.5),
    dot(14.5, 7),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'french-fries': P(4, ['pop'], lift([1, 2, 3], [12, 12.32], 1.5)),
  'onion-rings': P(4, ['rattle'], rattle(ALL, [12, 11.54], 1)),
  'corn-dog': P(3, ['swing'], swing(ALL, [4, 21], 10)),
  'sloppy-joe': P(5, ['press'], press([0, 3, 4], [12, 10.5], 1)),
}
