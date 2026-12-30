// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  quesadilla: 'food',
  enchilada: 'food',
  tamale: 'food',
  tostada: 'food',
  chimichanga: 'food',
}

export const recipes: Record<string, Recipe> = {
  quesadilla: () => [
    path('M3 15.5C3 10 7 6 12 6S21 10 21 15.5Z'),
    path('M3 15.5Q4.5 19 7.5 16.5T12 16.5T16.5 16.5T21 15.5'),
    path('M7.5 12.5L10 9.5'),
    path('M11.5 12.5L14 9.5'),
    path('M15.5 12.5L17 11'),
  ],
  enchilada: (p) => [
    rect(2.5, 4.5, 19, 6.5, R(3.2, p, 3.25)),
    rect(2.5, 13, 19, 6.5, R(3.2, p, 3.25)),
    path('M7 8C8.5 7 10.5 7 12 8S15.5 9 17 8'),
    path('M7 16.5C8.5 15.5 10.5 15.5 12 16.5S15.5 17.5 17 16.5'),
  ],
  tamale: (p) => [
    poly(
      [
        [2.5, 5.5],
        [21.5, 5],
        [19, 8],
        [21.5, 10],
        [19, 12],
        [21.5, 15],
        [2.5, 14.5],
        [5, 12],
        [2.5, 10],
        [5, 8],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M12 5.3L12 14.8'),
    path('M7.5 10L9.5 10'),
    path('M14.5 10L16.5 10'),
    path('M12 14.8L10 18.5'),
    path('M12 14.8L14 18.5'),
  ],
  tostada: () => [
    path('M2.5 14C2.5 16.5 7 18 12 18S21.5 16.5 21.5 14S17 10.5 12 10.5S2.5 11.5 2.5 14Z'),
    path('M5 11.5C4.5 9 7 7.5 9 8.5C9 5.5 14 4.5 15.5 7.5C18 6.5 20 8.5 19 11.5'),
  ],
  chimichanga: (p) => [
    rect(2.5, 10, 19, 9.5, R(4.5, p, 4.75)),
    path('M8 10C7 7.5 9.5 6 11 7C11.5 4.5 15 4.5 15.5 7C17.5 6.5 18.5 8.5 17 10'),
    path('M7 13L6 16.5'),
    path('M12 13L11 16.5'),
    path('M17 13L16 16.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  quesadilla: P(5, ['lift'], lift(ALL, [12, 17.75], 1)),
  enchilada: P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  tamale: P(6, ['rattle'], rattle(ALL, [12, 11.77], 0.8)),
  tostada: P(2, ['lift'], lift(1, [12.1, 11.5], 1)),
  chimichanga: P(5, ['pop'], pop(ALL, [12, 19.5], 0.1)),
}
