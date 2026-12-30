// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  tractor: 'garden',
  sickle: 'garden',
  pitchfork: 'garden',
  'irrigation-sprinkler': 'garden',
  greenhouse: 'garden',
}

export const recipes: Record<string, Recipe> = {
  tractor: (p) => [
    round(7, 16, 4, p),
    round(18.5, 18, 2, p),
    path('M5.5 12.33L5.5 5L12.5 5L14 11L20 11L20 16.68'),
    path('M10.46 18L16.5 18'),
    path('M17 11L17 7'),
  ],
  sickle: () => [
    path('M10 14C16 16 21 12 20 7.5 19.5 5 17 3 13 3c3.5 2 4.5 5 3 7-1.5 2.5-5 2-7.5.5z'),
    path('M9.84 13.64L4.5 20'),
  ],
  pitchfork: () => [path('M7 3v5a5 5 0 0 0 10 0V3'), path('M12 3L12 21')],
  'irrigation-sprinkler': (p) => [
    rect(10, 6, 4, 3, R(1, p, 1.5)),
    path('M12 9L12 19.5'),
    path('M10.11 6.55Q8.5 4.5 7 4.5M5 5.5Q4 6.7 3.6 8.5M2.8 11.5Q2.5 14 2.5 16.5'),
    path('M13.89 6.55Q15.5 4.5 17 4.5M19 5.5Q20 6.7 20.4 8.5M21.2 11.5Q21.5 14 21.5 16.5'),
    path('M8 19.5L16 19.5'),
  ],
  greenhouse: (p) => [
    poly(
      [
        [3, 9.5],
        [12, 3],
        [21, 9.5],
        [21, 21],
        [3, 21],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    path('M3.11 9.5L20.89 9.5M8 6L8 9.5M12 3.3L12 9.5M16 6L16 9.5'),
    pline(
      [
        [13.5, 21],
        [13.5, 13],
        [18, 13],
        [18, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path(
      'M8.5 18V14M8.5 15.5C8.5 14 7 13 5.5 13C5.5 14.5 7 15.5 8.5 15.5zM8.5 14.5C8.5 13 10 12 11.5 12C11.5 13.5 10 14.5 8.5 14.5z',
    ),
    poly(
      [
        [6.5, 18],
        [10.5, 18],
        [10, 21],
        [7, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  tractor: P(5, ['rattle'], rattle(ALL, [11.75, 20], 0.8)),
  sickle: P(2, ['swing'], swing(ALL, [4.5, 20], 12)),
  pitchfork: P(2, ['lift'], lift(ALL, [12, 21], 1)),
  'irrigation-sprinkler': P(5, ['spray'], pop([2, 3], [12, 6.5], 0.06)),
  greenhouse: P(5, ['sway'], swing(3, [8.5, 18], 8)),
}
