// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  scroll: 'files',
  'filing-cabinet': 'files',
  'case-file': 'files',
  'evidence-folder': 'files',
  'national-flag': 'files',
  'city-hall': 'files',
  petition: 'files',
  decree: 'files',
}

export const recipes: Record<string, Recipe> = {
  scroll: () => [
    path(
      'M8 3.5L18.5 3.5C20 3.5 21 4.6 21 6S20 8.5 18.5 8.5L16 8.5L16 18C16 19.5 15 20.5 13.5 20.5L5.5 20.5C4 20.5 3 19.5 3 18L3 17L11 17L11 18C11 19.5 12 20.5 13.5 20.5',
    ),
    path('M8 3.5C6.5 3.5 5.5 4.5 5.5 6L5.5 17'),
    path('M9 9L13 9'),
    path('M9 13L13 13'),
  ],
  'filing-cabinet': (p) => [
    rect(5, 3, 14, 18, R(2, p, 7)),
    path('M5 12L19 12'),
    rect(9, 6, 6, 3, R(0.75, p, 1.5)),
    rect(9, 15, 6, 3, R(0.75, p, 1.5)),
  ],
  'case-file': (p) => [
    path('M3 6.5A2 2 0 0 1 5 4.5L9 4.5L11 7L19 7A2 2 0 0 1 21 9L21 17.5A2 2 0 0 1 19 19.5L5 19.5A2 2 0 0 1 3 17.5Z'),
    rect(7, 11, 10, 5, R(1, p, 2.5)),
    path('M9.5 13.5L14.5 13.5'),
  ],
  'evidence-folder': (p) => [
    pline(
      [
        [9, 18.5],
        [3, 18.5],
        [3, 3.5],
        [9, 3.5],
        [11, 6],
        [21, 6],
        [21, 7.5],
      ],
      [0, 2, 2, 2, 2, 2, 0],
      p,
    ),
    path('M12 18.5C12.3 17.3 12 16.2 12 15C12 12.2 14.2 10 16.8 10S21.5 12.2 21.5 15C21.5 16.2 21.5 17.2 21.2 18.2'),
    path('M14 20.5C15 18.8 14.5 17 14.5 15.2C14.5 13.8 15.5 12.7 16.8 12.7S19 13.8 19 15.2C19 17 18.8 18.8 18 20.5'),
    path('M16.8 15.5C16.8 17.3 16.6 18.8 16 20.5'),
  ],
  'national-flag': () => [
    path('M5 3L5 21'),
    path('M5 4.5C7.5 3 9.5 3 12 4.5S16.5 6 19 4.5L19 14.5C16.5 16 14.5 16 12 14.5S7.5 13 5 14.5'),
    path('M5 9.5C7.5 8 9.5 8 12 9.5S16.5 11 19 9.5'),
  ],
  'city-hall': (p) => [
    path('M9 8L12 3.5L15 8Z'),
    rect(9, 8, 6, 12.5, 0),
    pline(
      [
        [9, 12],
        [3.5, 12],
        [3.5, 20.5],
        [20.5, 20.5],
        [20.5, 12],
        [15, 12],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    round(12, 11.5, 1, p),
    path('M11 20.5L11 17.5A1 1 0 0 1 13 17.5L13 20.5'),
  ],
  petition: (p) => [
    rect(5, 3, 14, 18, R(2, p, 7)),
    pline(
      [
        [9, 3],
        [9, 5],
        [15, 5],
        [15, 3],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8 10C9 8 10 8 10 10S11.5 11 12.5 10S14.5 9 16 10'),
    path('M8 15.5C9 13.5 10 13.5 10 15.5S11.5 16.5 12.5 15.5S14.5 14.5 16 15.5'),
  ],
  decree: (p) => [
    pline(
      [
        [12, 20.5],
        [4.5, 20.5],
        [4.5, 3.5],
        [19.5, 3.5],
        [19.5, 10],
      ],
      [0, 2, 2, 2, 0],
      p,
    ),
    path('M8 8L16 8'),
    path('M8 12L12 12'),
    round(16.5, 15, 3, p),
    path('M15 17.65L15 21.5L16.5 20.3L18 21.5L18 17.65'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  scroll: P(4, ['unroll'], lift(ALL, [12, 20.5], 1)),
  'filing-cabinet': P(4, ['open'], lift(3, [12, 16.5], 0.9)),
  'case-file': P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  'evidence-folder': P(4, ['search'], rattle([1, 2, 3], [16.75, 15.25], 1)),
  'national-flag': P(3, ['wave'], flicker([1, 2], [5, 9.5])),
  'city-hall': P(5, ['rise'], lift([0, 1, 3], [12, 20.5], 1)),
  petition: P(4, ['sign'], rattle([2, 3], [8, 12.58], 1)),
  decree: P(5, ['stamp'], pop([3, 4], [16.5, 15], 0.12)),
}
