// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle } from '../../poses/dsl.ts'
import { path, pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  coupe: 'transport',
  'station-wagon': 'transport',
  minivan: 'transport',
  microcar: 'transport',
}

export const recipes: Record<string, Recipe> = {
  coupe: (p) => [
    pline(
      [
        [5, 15.5],
        [2.5, 15.5],
        [2.5, 11],
        [5.5, 10],
        [9.5, 6.5],
        [13.5, 6.5],
        [17, 10],
        [21.5, 11.5],
        [21.5, 15.5],
        [19, 15.5],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M9 15.5L15 15.5'),
    path('M5.5 10L17 10'),
    round(7, 15.5, 2, p),
    round(17, 15.5, 2, p),
  ],
  'station-wagon': (p) => [
    pline(
      [
        [5, 16],
        [2.5, 16],
        [2.5, 6.5],
        [14, 6.5],
        [17.5, 10.5],
        [21.5, 11.5],
        [21.5, 16],
        [19, 16],
      ],
      [0, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M9 16L15 16'),
    path('M2.5 10.5L17.5 10.5'),
    path('M7 6.5L7 10.5'),
    path('M11.5 6.5L11.5 10.5'),
    round(7, 16, 2, p),
    round(17, 16, 2, p),
  ],
  minivan: (p) => [
    pline(
      [
        [5, 17],
        [3, 17],
        [3, 6],
        [13, 6],
        [17.5, 11],
        [21, 12],
        [21, 17],
        [19, 17],
      ],
      [0, 2, 2, 2, 2, 2, 2, 0],
      p,
    ),
    path('M9 17L15 17'),
    path('M3 11L17.5 11'),
    path('M10.5 6L10.5 17'),
    round(7, 17, 2, p),
    round(17, 17, 2, p),
  ],
  microcar: (p) => [
    path('M6 17L5 17L5 11C5 8 7 5.5 10 5.5L13 5.5C16 5.5 17 8.5 18 11C19.5 11.5 20 12.5 20 14L20 17L18 17'),
    path('M10 17L14 17'),
    path('M8 11.5C8 9.5 9 8.5 11 8.5L13 8.5C14.5 8.5 15.5 10 16 11.5Z'),
    round(8, 17, 2, p),
    round(16, 17, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  coupe: P(5, ['dash'], rattle(ALL, [12, 17.5], 0.8)),
  'station-wagon': P(7, ['dash'], rattle(ALL, [12, 18], 0.8)),
  minivan: P(6, ['dash'], rattle(ALL, [12, 19], 0.8)),
  microcar: P(5, ['putter'], rattle(ALL, [12.5, 19], 0.8)),
}
