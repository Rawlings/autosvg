// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { path, pline, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'nurse-with-wheelchair': 'people',
  'helping-to-stand': 'people',
  'hand-holding-wrinkled': 'people',
}

export const recipes: Record<string, Recipe> = {
  'nurse-with-wheelchair': (p) => [
    round(6.5, 7.5, 2.5, p),
    pline(
      [
        [4.5, 6],
        [3, 3],
        [10, 3],
        [8.5, 6],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M6.5 12L6 15.5'),
    pline(
      [
        [4, 21.5],
        [6, 15.5],
        [8.5, 21.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6.5 12L11.5 12.5'),
    path('M11.5 10L11.5 18L18.5 18L20.5 21.5'),
    round(14, 18, 3.5, p),
  ],
  'helping-to-stand': (p) => [
    round(7, 4.5, 2, p),
    path('M6.5 8L7.5 14'),
    pline(
      [
        [4, 21],
        [7.5, 14],
        [10, 21],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [6.76, 9.54],
        [12, 12.5],
        [15, 12],
      ],
      [0, 1, 0],
      p,
    ),
    round(16.5, 8, 2, p),
    pline(
      [
        [15, 12],
        [18.5, 16],
        [14.5, 16.5],
        [14.5, 21],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M21 9L21 21'),
  ],
  'hand-holding-wrinkled': () => [
    path('M2.5 8L5.5 8C7.5 8 8.5 5.5 11 5.5C13 5.5 14 6.5 16 7.5C17.5 8.3 16.8 10.5 15 10L12 9'),
    path('M21.5 8L18 8C17.2 8 16.6 7.9 16 7.5'),
    path('M2.5 15.5L5.5 15.5C7.5 15.5 8.5 19 11.5 19C14 19 16 17 18 15.5C19.5 14.3 18 12.2 16.2 13.2L13 15'),
    path('M21.5 13.5L18.34 13.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'nurse-with-wheelchair': P(7, ['roll'], rattle(ALL, [11.9, 12.25], 1)),
  'helping-to-stand': P(7, ['lift'], lift([4, 5], [16.5, 13.5], 1.2)),
  'hand-holding-wrinkled': P(4, ['comfort'], press([0, 1], [12, 7.79], 0.9)),
}
